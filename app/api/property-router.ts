import { z } from "zod";
import { eq, and, like, sql } from "drizzle-orm";
import { createRouter, publicQuery, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { properties } from "@db/schema";
import { TRPCError } from "@trpc/server";

export const propertyRouter = createRouter({
  list: publicQuery
    .input(
      z
        .object({
          city: z.string().optional(),
          state: z.string().optional(),
          propertyType: z
            .enum(["apartment", "house", "condo", "townhouse"])
            .optional(),
          minRent: z.number().optional(),
          maxRent: z.number().optional(),
          bedrooms: z.number().optional(),
          status: z
            .enum(["available", "rented", "pending"])
            .default("available"),
          limit: z.number().min(1).max(100).default(20),
          offset: z.number().min(0).default(0),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const filters = input ?? {
        status: "available" as const,
        limit: 20,
        offset: 0,
      };
      const conditions = [];

      const status = filters.status ?? "available";
      const limit = filters.limit ?? 20;
      const offset = filters.offset ?? 0;

      conditions.push(eq(properties.status, status));
      if (filters.city)
        conditions.push(like(properties.city, `%${filters.city}%`));
      if (filters.state)
        conditions.push(like(properties.state, `%${filters.state}%`));
      if (filters.propertyType)
        conditions.push(eq(properties.propertyType, filters.propertyType));
      if (filters.bedrooms !== undefined)
        conditions.push(eq(properties.bedrooms, filters.bedrooms));

      const whereClause =
        conditions.length > 0 ? and(...conditions) : undefined;

      const items = await db
        .select()
        .from(properties)
        .where(whereClause)
        .limit(limit)
        .offset(offset)
        .orderBy(properties.createdAt);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(properties)
        .where(whereClause);

      return {
        items,
        total: countResult[0]?.count || 0,
        limit,
        offset,
      };
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db
        .select()
        .from(properties)
        .where(eq(properties.id, input.id));

      if (!result[0]) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Property not found",
        });
      }
      return result[0];
    }),

  create: authedQuery
    .input(
      z.object({
        title: z.string().min(1).max(255),
        description: z.string().optional(),
        address: z.string().min(1).max(500),
        city: z.string().min(1).max(100),
        state: z.string().min(1).max(50),
        zipCode: z.string().min(1).max(20),
        propertyType: z.enum(["apartment", "house", "condo", "townhouse"]),
        bedrooms: z.number().min(0).default(0),
        bathrooms: z.number().min(0).default(0),
        squareFeet: z.number().optional(),
        monthlyRent: z.number().min(0),
        images: z.array(z.string()).default([]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const user = ctx.user;

      if (user.role !== "realtor" && user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only realtors and admins can list properties",
        });
      }

      const result = await db
        .insert(properties)
        .values({
          ...input,
          realtorId: user.id,
          status: "available",
        })
        .returning({ id: properties.id });

      return { id: Number(result[0].id), success: true };
    }),

  update: authedQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().min(1).max(255).optional(),
        description: z.string().optional(),
        address: z.string().min(1).max(500).optional(),
        city: z.string().min(1).max(100).optional(),
        state: z.string().min(1).max(50).optional(),
        zipCode: z.string().min(1).max(20).optional(),
        propertyType: z
          .enum(["apartment", "house", "condo", "townhouse"])
          .optional(),
        bedrooms: z.number().min(0).optional(),
        bathrooms: z.number().min(0).optional(),
        squareFeet: z.number().optional(),
        monthlyRent: z.number().min(0).optional(),
        status: z.enum(["available", "rented", "pending"]).optional(),
        images: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const { id, ...data } = input;

      const existing = await db
        .select()
        .from(properties)
        .where(eq(properties.id, id));

      if (!existing[0]) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Property not found",
        });
      }

      if (existing[0].realtorId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can only update your own properties",
        });
      }

      const updateData: Record<string, unknown> = {};
      if (data.title !== undefined) updateData.title = data.title;
      if (data.description !== undefined)
        updateData.description = data.description;
      if (data.address !== undefined) updateData.address = data.address;
      if (data.city !== undefined) updateData.city = data.city;
      if (data.state !== undefined) updateData.state = data.state;
      if (data.zipCode !== undefined) updateData.zipCode = data.zipCode;
      if (data.propertyType !== undefined)
        updateData.propertyType = data.propertyType;
      if (data.bedrooms !== undefined) updateData.bedrooms = data.bedrooms;
      if (data.bathrooms !== undefined) updateData.bathrooms = data.bathrooms;
      if (data.squareFeet !== undefined)
        updateData.squareFeet = data.squareFeet;
      if (data.monthlyRent !== undefined)
        updateData.monthlyRent = data.monthlyRent;
      if (data.status !== undefined) updateData.status = data.status;
      if (data.images !== undefined) updateData.images = data.images;

      await db.update(properties).set(updateData).where(eq(properties.id, id));
      return { success: true };
    }),

  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const existing = await db
        .select()
        .from(properties)
        .where(eq(properties.id, input.id));

      if (!existing[0]) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Property not found",
        });
      }

      if (existing[0].realtorId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can only delete your own properties",
        });
      }

      await db.delete(properties).where(eq(properties.id, input.id));
      return { success: true };
    }),

  myProperties: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const user = ctx.user;

    const items = await db
      .select()
      .from(properties)
      .where(eq(properties.realtorId, user.id))
      .orderBy(properties.createdAt);

    return { items };
  }),
});
