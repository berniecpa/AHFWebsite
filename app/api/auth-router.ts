import { z } from "zod";
import { eq } from "drizzle-orm";
import { createRouter, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { users } from "@db/schema";

export const authRouter = createRouter({
  // Returns the current user (created on first authenticated request).
  me: authedQuery.query(opts => opts.ctx.user),

  // Sign-out is handled entirely on the client (Firebase signOut clears the
  // ID token). Kept as a no-op so existing callers don't break.
  logout: authedQuery.mutation(() => ({ success: true })),

  // Saves profile details captured at registration. The "Join as Realtor" flow
  // sets `asRealtor`, which promotes a brand-new "user" to "realtor".
  completeProfile: authedQuery
    .input(
      z.object({
        name: z.string().min(1).max(255).optional(),
        phone: z.string().max(50).optional(),
        company: z.string().max(255).optional(),
        asRealtor: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const data: Record<string, unknown> = {};
      if (input.name !== undefined) data.name = input.name;
      if (input.phone !== undefined) data.phone = input.phone;
      if (input.company !== undefined) data.company = input.company;
      if (input.asRealtor && ctx.user.role === "user") {
        data.role = "realtor";
      }

      if (Object.keys(data).length > 0) {
        await db.update(users).set(data).where(eq(users.id, ctx.user.id));
      }
      return { success: true };
    }),
});
