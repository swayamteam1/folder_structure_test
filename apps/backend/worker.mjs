import { httpServerHandler } from 'cloudflare:node';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const mod = require('./dist/app.js');
const app = mod.default ?? mod.app;

const PORT = Number(process.env.PORT) || 3000;
const server = createServer(app);
server.listen(PORT);

const handler = httpServerHandler({ port: PORT });

function httpsRedirect(request) {
  const url = new URL(request.url);
  const host = url.hostname;
  const local = host === 'localhost' || host === '127.0.0.1';
  if (url.protocol === 'http:' && !local) {
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return null;
}

export default {
  async fetch(request, env, ctx) {
    const redirected = httpsRedirect(request);
    if (redirected) return redirected;

    try {
      // Inject Cloudflare Worker environment variables & secrets into process.env
      if (env) {
        for (const [key, value] of Object.entries(env)) {
          if (typeof value === 'string') {
            process.env[key] = value;
          }
        }
      }

      const headers = new Headers(request.headers);
      const cfIp = headers.get('cf-connecting-ip');
      if (cfIp && !headers.get('x-forwarded-for')) {
        headers.set('x-forwarded-for', cfIp);
      }
      if (!headers.get('x-forwarded-proto')) {
        headers.set('x-forwarded-proto', new URL(request.url).protocol.replace(':', ''));
      }

      return handler.fetch(new Request(request, { headers }), env, ctx);
    } catch (err) {
      console.error('Worker exception:', err && err.message ? err.message : 'unknown');
      return new Response(
        JSON.stringify({
          success: false,
          error: 'ServerError',
          message: 'Unable to process the request safely. Please try again later.',
        }),
        {
          status: 500,
          headers: {
            'content-type': 'application/json; charset=utf-8',
          },
        }
      );
    }
  },
};
