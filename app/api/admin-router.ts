import { z } from "zod";
import { eq, desc, sql } from "drizzle-orm";
import { createRouter, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { users, properties } from "@db/schema";

export const adminRouter = createRouter({
  stats: adminQuery.query(async () => {
    const db = getDb();

    const [userCount, realtorCount, adminCount, propertyCount, availableCount] = await Promise.all([
      db.select({ count: sql<number>`count(*)` }).from(users),
      db.select({ count: sql<number>`count(*)` }).from(users).where(eq(users.role, "realtor")),
      db.select({ count: sql<number>`count(*)` }).from(users).where(eq(users.role, "admin")),
      db.select({ count: sql<number>`count(*)` }).from(properties),
      db.select({ count: sql<number>`count(*)` }).from(properties).where(eq(properties.status, "available")),
    ]);

    return {
      totalUsers: userCount[0]?.count || 0,
      totalRealtors: realtorCount[0]?.count || 0,
      totalAdmins: adminCount[0]?.count || 0,
      totalProperties: propertyCount[0]?.count || 0,
      availableProperties: availableCount[0]?.count || 0,
    };
  }),

  users: adminQuery
    .input(
      z.object({
        role: z.enum(["user", "realtor", "admin"]).optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const filters = input ?? { limit: 50, offset: 0 };
      const limit = filters.limit ?? 50;
      const offset = filters.offset ?? 0;

      const items = await db
        .select()
        .from(users)
        .orderBy(desc(users.createdAt))
        .limit(limit)
        .offset(offset);

      const countResult = await db.select({ count: sql<number>`count(*)` }).from(users);

      return { items, total: countResult[0]?.count || 0, limit, offset };
    }),

  updateUserRole: adminQuery
    .input(
      z.object({
        userId: z.number(),
        role: z.enum(["user", "realtor", "admin"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.update(users).set({ role: input.role }).where(eq(users.id, input.userId));
      return { success: true };
    }),

  allProperties: adminQuery
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const filters = input ?? { limit: 50, offset: 0 };
      const limit = filters.limit ?? 50;
      const offset = filters.offset ?? 0;

      const items = await db
        .select()
        .from(properties)
        .orderBy(desc(properties.createdAt))
        .limit(limit)
        .offset(offset);

      const countResult = await db.select({ count: sql<number>`count(*)` }).from(properties);

      return { items, total: countResult[0]?.count || 0, limit, offset };
    }),
});
