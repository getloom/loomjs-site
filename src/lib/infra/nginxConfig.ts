// Outputs an nginx config with configured values.
export const render_nginx_config = (
	PUBLIC_DEPLOY_SERVER_HOST: string,
	production_server_host: string,
	REMOTE_NGINX_502_DIR: string,
): string => {	

    //TODO the 502.html file in this config 
    //has an implicit dependency on a Loom instance having already been installed
	return `

server {
  server_name ${PUBLIC_DEPLOY_SERVER_HOST};

  error_page 502 /502.html;
  location /502.html {
      root ${REMOTE_NGINX_502_DIR};
  }

  location / {
    proxy_pass http://${production_server_host};
  }

}

  `.trim();
};