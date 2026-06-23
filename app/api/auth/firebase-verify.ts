import * as jose from "jose";
import { env } from "../lib/env";

// Google's public keys for Firebase Auth ID tokens (JWK form). jose caches the
// key set per isolate and honours the Cache-Control header.
const JWKS_URL =
  "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

let jwksCache: ReturnType<typeof jose.createRemoteJWKSet> | undefined;
function getJwks() {
  if (!jwksCache) {
    jwksCache = jose.createRemoteJWKSet(new URL(JWKS_URL));
  }
  return jwksCache;
}

export interface FirebaseClaims {
  uid: string;
  email?: string;
  name?: string;
  picture?: string;
}

// Verifies a Firebase ID token without the Admin SDK / a service account:
// it checks the RS256 signature against Google's public keys and validates the
// issuer/audience against the project id. Safe to run on Cloudflare Workers.
export async function verifyFirebaseToken(
  idToken: string
): Promise<FirebaseClaims> {
  const projectId = env.firebaseProjectId;
  if (!projectId) {
    throw new Error("FIREBASE_PROJECT_ID is not configured on the server.");
  }

  const { payload } = await jose.jwtVerify(idToken, getJwks(), {
    issuer: `https://securetoken.google.com/${projectId}`,
    audience: projectId,
    algorithms: ["RS256"],
  });

  const uid = (payload.sub as string) || (payload.user_id as string);
  if (!uid) {
    throw new Error("Firebase token is missing a subject (uid).");
  }

  return {
    uid,
    email: payload.email as string | undefined,
    name:
      (payload.name as string | undefined) ??
      (payload.email as string | undefined),
    picture: payload.picture as string | undefined,
  };
}
