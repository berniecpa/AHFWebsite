import "dotenv/config";
import { setRuntimeEnv } from "./runtime";
import app from "./app";

// Local Node entry (Vite dev server + `npm start`). Surfaces process.env to the
// runtime config layer. On Cloudflare, api/index.ts is the entry instead.
setRuntimeEnv(process.env as never);

export default app;

if (process.env.NODE_ENV === "production") {
  const { serve } = await import("@hono/node-server");
  const { serveStaticFiles } = await import("./lib/vite");
  serveStaticFiles(app as never);

  const port = parseInt(process.env.PORT || "3000");
  serve({ fetch: app.fetch, port }, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
