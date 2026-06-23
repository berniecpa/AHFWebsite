import { Errors } from "@contracts/errors";
import { env } from "../lib/env";
import { findUserByUnionId, upsertUser } from "../queries/users";
import { verifyFirebaseToken } from "./firebase-verify";

// Authenticates a request from its `Authorization: Bearer <firebase-id-token>`
// header. On first sign-in the user row is created (the Firebase uid is stored
// as `unionId`). The configured owner email is granted the admin role.
export async function authenticateRequest(headers: Headers) {
  const header =
    headers.get("authorization") || headers.get("Authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    throw Errors.forbidden("Missing authentication token.");
  }

  let claims;
  try {
    claims = await verifyFirebaseToken(match[1]);
  } catch {
    throw Errors.forbidden("Invalid authentication token.");
  }

  let user = await findUserByUnionId(claims.uid);
  if (!user) {
    const ownerEmail = env.ownerEmail.toLowerCase();
    const isOwner =
      ownerEmail.length > 0 &&
      (claims.email ?? "").toLowerCase() === ownerEmail;

    await upsertUser({
      unionId: claims.uid,
      name: claims.name ?? null,
      email: claims.email ?? null,
      avatar: claims.picture ?? null,
      role: isOwner ? "admin" : undefined,
      lastSignInAt: new Date(),
    });
    user = await findUserByUnionId(claims.uid);
  }

  if (!user) {
    throw Errors.forbidden("User not found.");
  }
  return user;
}
