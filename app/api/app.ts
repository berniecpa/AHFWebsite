import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router";
import { createContext } from "./context";

// Shared Hono app — used by both the Cloudflare Workers entry (api/index.ts)
// and the local Node entry (api/boot.ts). It only handles /api/* routes; static
// assets and SPA fallback are handled by the respective entry/runtime.
//
// Auth is stateless: the React client sends a Firebase ID token as a
// `Authorization: Bearer` header, verified per-request in the tRPC context.
const app = new Hono();

app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));
app.use("/api/trpc/*", async c => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });
});
app.all("/api/*", c => c.json({ error: "Not Found" }, 404));

export default app;
