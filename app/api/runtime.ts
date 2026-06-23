// Cloudflare Workers runtime bindings, captured once per isolate.
//
// On Workers, bindings (D1, vars, secrets, static assets) are only available on
// the `env` argument of the fetch handler — not on a module-level `process.env`.
// The rest of the backend was written against module-scope config, so we capture
// `env` on each request (it is stable for the lifetime of the isolate) and expose
// it to the data/config layers that need it.

export interface Env {
  DB: D1Database;
  ASSETS?: { fetch: (req: Request) => Promise<Response> };
  APP_ID?: string;
  APP_SECRET?: string;
  DATABASE_URL?: string;
  KIMI_AUTH_URL?: string;
  KIMI_OPEN_URL?: string;
  OWNER_UNION_ID?: string;
  NODE_ENV?: string;
  [key: string]: unknown;
}

// Minimal structural type so we don't require @cloudflare/workers-types at build time.
export interface D1Database {
  prepare: (query: string) => unknown;
  batch: (statements: unknown[]) => Promise<unknown>;
  dump: () => Promise<ArrayBuffer>;
  exec: (query: string) => Promise<unknown>;
}

let current: Env | undefined;

export function setRuntimeEnv(env: Env): void {
  current = env;
}

export function getRuntimeEnv(): Env | undefined {
  return current;
}
