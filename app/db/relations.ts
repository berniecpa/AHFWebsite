import { relations } from "drizzle-orm";
import { users, properties } from "./schema";

export const usersRelations = relations(users, ({ many }) => ({
  properties: many(properties),
}));

export const propertiesRelations = relations(properties, ({ one }) => ({
  realtor: one(users, {
    fields: [properties.realtorId],
    references: [users.id],
  }),
}));
