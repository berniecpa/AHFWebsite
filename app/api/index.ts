import app from "./app";
import { setRuntimeEnv, type Env } from "./runtime";

// Cloudflare Workers entry point.
export default {
  async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
    // Make D1 + vars/secrets available to the data/config layers for this isolate.
    setRuntimeEnv(env);

    const url = new URL(request.url);

    // API + OAuth callback are served by the Hono app.
    if (url.pathname.startsWith("/api/")) {
      return app.fetch(request, env as never, ctx as never);
    }

    // Static assets are served automatically by Cloudflare before this Worker
    // runs; reaching here means no asset matched, so serve the SPA shell so
    // client-side routes (e.g. /properties, /login) resolve.
    if (env.ASSETS) {
      const indexUrl = new URL(request.url);
      indexUrl.pathname = "/index.html";
      return env.ASSETS.fetch(
        new Request(indexUrl.toString(), {
          method: "GET",
          headers: request.headers,
        })
      );
    }

    return new Response("Not found", { status: 404 });
  },
};
