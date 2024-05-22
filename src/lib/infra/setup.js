//import {execSync} from 'node:child_process';
//1 bundle ./build & package.json & package-lock.json together into a tar

export {};
//FROM CORE LOOM SETUP
			// // Install nginx:
			// logSequence('Installing nginx...') +
			// 	`apt install -y nginx;
			// 	sudo unlink /etc/nginx/sites-enabled/default;
			// 	touch ${REMOTE_NGINX_CONFIG_PATH};
			// 	echo '${nginxConfig}' >> ${REMOTE_NGINX_CONFIG_PATH};
			// 	cat ${REMOTE_NGINX_CONFIG_PATH};
			// 	ln -s ${REMOTE_NGINX_CONFIG_PATH} ${REMOTE_NGINX_SYMLINK_PATH};
			// 	touch ${REMOTE_NGINX_HTML_DIR}/502.html;
			// 	echo '${nginxHtmlSource}' >> ${REMOTE_NGINX_HTML_DIR}/502.html;
			// 	systemctl start nginx;`,
			// //
			// //
			// // Install certbot for HTTPS:
			// logSequence('Enabling HTTPS with cerbot and nginx...') +
			// 	`apt install -y certbot python3-certbot-nginx;
			// 	certbot --nginx --non-interactive --agree-tos --email ${CERTBOT_EMAIL} -d ${PUBLIC_DEPLOY_SERVER_HOST};
			// 	systemctl restart nginx.service;`,
			// //




//Check for a 'setup' file & return if found

//TODO do nginx setup here
// const REMOTE_NGINX_CONFIG_PATH = '/etc/nginx/sites-available/site.conf';
// const REMOTE_NGINX_SYMLINK_PATH = '/etc/nginx/sites-enabled/site.conf';
// const REMOTE_NGINX_HTML_DIR = '/var/www/html';

// const PUBLIC_DEPLOY_SERVER_HOST = 'getloom.org';
// const server_host = 'localhost:3001';

// dump following structure into REMOTE_NGINX_CONFIG_PATH
// server {
//     server_name getloom.org;
  
//     error_page 502 /502.html;
//     location /502.html {
//           root /var/www/html;
//     }
  
//     location / {
//           proxy_pass http://localhost:3001;
//     }
//   }

//TODO https cert install here as well

//TODO touch setup file `site_state_setup`