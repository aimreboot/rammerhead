module.exports = {
  bindingAddress: '0.0.0.0',
  port: Number(process.env.PORT) || 8080,
  crossDomainPort: 443,
  enableWorkers: false,
  password: null,
  getServerInfo: (req) => ({
    hostname: req.headers.host.split(':')[0],
    port: 443,
    crossDomainPort: 443,
    protocol: 'https:',
  }),
  getIP: (req) =>
    (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '')
      .split(',')[0]
      .trim(),
  stripClientHeaders: ['x-forwarded-proto', 'x-forwarded-for', 'x-real-ip'],
};
