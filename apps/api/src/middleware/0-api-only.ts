import { defineHandler, HTTPError } from 'nitro';

import { eventEnv } from '../utils/env';

// The deployed cache has no dashboard, accounts, stats or cleanup API.
export default defineHandler((event) => {
  if (eventEnv(event).API_ONLY !== 'true') return;
  const { pathname } = event.url;
  if (pathname === '/ping' || pathname.startsWith('/v8/')) return;
  throw new HTTPError({ status: 404, message: 'Not found' });
});
