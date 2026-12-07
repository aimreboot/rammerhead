// Single-port PaaS config (Bonto free tier: one exposed port, TLS terminated at the edge).
//
// Two deliberate departures from a naive PORT-based config, both measured:
//  1. crossDomainPort MUST be null here. RammerheadProxy takes a two-server branch whenever
//     crossDomainPort is truthy (src/classes/RammerheadProxy.js:182-196 -> super.start({port1, port2})),
//     so setting it to the same value as `port` binds a second listener on the same port and the
//     process dies with "listen EADDRINUSE: address already in use 0.0.0.0:PORT". null selects the
//     single-server path, which mocks hammerhead's second server.
//  2. getServerInfo reports port 443 / https: because that is the public origin the browser sees;
//     reporting PORT would emit proxy urls like https://host:PORT/... which the edge does not serve.
//     With port === crossDomainPort, src/util/fixCorsMissingOriginHeader.js re-adds the Origin
//     header the real fetch would otherwise omit.
module.exports = {
  bindingAddress: '0.0.0.0',
  port: Number(process.env.PORT) || 8080,
  crossDomainPort: null,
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
