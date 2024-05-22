import {mkdir} from 'node:fs/promises';
import {execSync} from 'node:child_process';
import {config} from 'dotenv';

export {};
const BUILD_DIR = 'build';
const ARTIFACTS_DIR = 'dist/';
const ARTIFACT_PREFIX = 'site'
const DEPLOY_DIRNAME_PREFIX = 'deploy';
const CURRENT_DEPLOY_DIRNAME = 'current_site_deploy';
const ENV_FILE_PROD = '.env.production'

config({path: '.env.production'});
const DEPLOY_IP = process.env.DEPLOY_IP;
const DEPLOY_USER = process.env.DEPLOY_USER;
const ORIGIN = process.env.ORIGIN;
const PORT = process.env.PORT;
const DEPLOY_LOGIN = `${DEPLOY_USER}@${DEPLOY_IP}`;

//1 bundle ./build & package.json & package-lock.json together into a tar
await mkdir(ARTIFACTS_DIR, {recursive: true});
const timestamp = Date.now();
const artifact_name = `${ARTIFACT_PREFIX}_${timestamp}`;
const artifact_filename = artifact_name + '.tar';
const artifact_local_path = ARTIFACTS_DIR + artifact_filename;
console.log(`creating artifact ${artifact_local_path}`);
execSync(`tar -cf ${artifact_local_path} ${BUILD_DIR} package.json package-lock.json`)

//TODO cleanup old tars here
//2 scp artifact to prod
console.log('copying the tar');
execSync(`scp ${artifact_local_path} ${DEPLOY_LOGIN}:${artifact_filename}`);
console.log('deploying artifact');
const deploy_dirname = `${DEPLOY_DIRNAME_PREFIX}_${artifact_name}`;
//3 ssh to prod & unpack plus symlink
console.log('setting up new deploy');
console.log(`making dir ${deploy_dirname}`);
execSync(`ssh ${DEPLOY_LOGIN} mkdir ${deploy_dirname}`);
console.log(`move ${artifact_filename} to ${deploy_dirname}`);
execSync(`ssh ${DEPLOY_LOGIN} mv ${artifact_filename} ${deploy_dirname}/`);
execSync(`ssh ${DEPLOY_LOGIN} "cd ${deploy_dirname};
tar -xf ${artifact_filename};
pm2 stop site;
npm ci;
cd ~/;
ln -sfn ${deploy_dirname}/ ${CURRENT_DEPLOY_DIRNAME}"`);        
console.log("new deploy installed");

//4 copy over .env var
execSync(`scp ${ENV_FILE_PROD} ${DEPLOY_LOGIN}:${CURRENT_DEPLOY_DIRNAME}/${ENV_FILE_PROD}`)

//5 pm2 run
console.log('restarting pm2')
execSync(`ssh ${DEPLOY_LOGIN} "cd ${CURRENT_DEPLOY_DIRNAME};ORIGIN=${ORIGIN} PORT=${PORT} pm2 start node --name '${ARTIFACT_PREFIX}' -- -r dotenv/config build"`)

//6 cleanup local and remote tar/dir
console.log('cleaning up previous deploys');
execSync(`ssh ${DEPLOY_LOGIN} "ls -t | grep ${DEPLOY_DIRNAME_PREFIX}_${ARTIFACT_PREFIX}_[0-9] | tail -n +3 | xargs -r rm -r --"`);
execSync(`cd ${ARTIFACTS_DIR}; ls -t | grep ${ARTIFACT_PREFIX}_[0-9] | tail -n +3 | xargs -r rm -r --`);

//TODO also still need to install https cert
