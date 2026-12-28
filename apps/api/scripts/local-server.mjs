import { createServer } from 'node:http';

import { middleware } from './index.mjs';

// The build orchestrator forks this entry and receives the OS-assigned port.
if (!process.send) throw new Error('Start the local cache with an IPC channel');
const server = createServer(middleware);
server.listen(0, '127.0.0.1', () => {
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('Expected a loopback TCP address');
  process.send?.({ port: address.port });
});

function stop() {
  server.closeAllConnections();
  server.close(() => process.exit(0));
}
process.on('disconnect', stop);
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
