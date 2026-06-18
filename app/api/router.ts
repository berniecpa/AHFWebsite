import { authRouter } from "./auth-router";
import { propertyRouter } from "./property-router";
import { adminRouter } from "./admin-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  property: propertyRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
