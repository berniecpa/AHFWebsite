import { getRuntimeEnv } from "../runtime";

// Reads config from the Cloudflare runtime env (vars/secrets) when running on
// Workers, falling back to process.env for local Node tooling.
function read(name: string): string {
  const cf = getRuntimeEnv() as Record<string, unknown> | undefined;
  const fromCf = cf?.[name];
  if (typeof fromCf === "string" && fromCf.length > 0) {
    return fromCf;
  }
  if (typeof process !== "undefined" && process.env && process.env[name]) {
    return process.env[name] as string;
  }
  return "";
}

// Lazy getters: on Workers there is no env at module-eval time, only inside the
// request handler. Each access reads the current runtime env.
export const env = {
  get isProduction() {
    return read("NODE_ENV") === "production";
  },
  // Firebase project id — used to verify Firebase ID tokens (issuer + audience).
  get firebaseProjectId() {
    return read("FIREBASE_PROJECT_ID");
  },
  // Optional: the email that should be granted the admin role on first sign-in.
  get ownerEmail() {
    return read("OWNER_EMAIL");
  },
};
