import { eq } from "drizzle-orm";
import * as schema from "@db/schema";
import type { InsertUser } from "@db/schema";
import { getDb } from "./connection";

export async function findUserByUnionId(unionId: string) {
  const rows = await getDb()
    .select()
    .from(schema.users)
    .where(eq(schema.users.unionId, unionId))
    .limit(1);
  return rows.at(0);
}

// Insert-or-update a user keyed by `unionId` (the Firebase uid). The role is
// only written when explicitly provided, so an existing user's role is never
// downgraded by a routine sign-in.
export async function upsertUser(data: InsertUser) {
  const updateSet: Partial<InsertUser> = { ...data, lastSignInAt: new Date() };
  if (data.role === undefined) {
    delete updateSet.role;
  }

  await getDb()
    .insert(schema.users)
    .values(data)
    .onConflictDoUpdate({ target: schema.users.unionId, set: updateSet });
}
