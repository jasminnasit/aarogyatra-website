module.exports = {
  apps: [
    {
      name: 'aarogyatra-web',
      script: 'server/index.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3001
      },
      max_memory_restart: '512M',
      time: true
    }
  ]
};
