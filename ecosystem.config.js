module.exports = {
  apps: [
    {
      name: 'familiacuts-strapi',
      script: 'npm',
      args: 'start',
      cwd: '/var/www/familiacuts-strapi',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        HOST: '0.0.0.0',
        PORT: 1337,
      },
      error_file: '/var/log/familiacuts-strapi/error.log',
      out_file: '/var/log/familiacuts-strapi/out.log',
      log_file: '/var/log/familiacuts-strapi/combined.log',
      time: true,
    },
  ],
};
