const BLOCKED_EXACT = new Set([
  '/wrangler.jsonc',
  '/wrangler.toml',
  '/.assetsignore',
  '/.env',
  '/package.json',
  '/package-lock.json',
  '/tsconfig.json',
  '/worker.js',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.toLowerCase();

    if (
      BLOCKED_EXACT.has(pathname) ||
      pathname.startsWith('/.env.') ||
      pathname.startsWith('/.git/')
    ) {
      return new Response('Not Found', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'no-store',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
