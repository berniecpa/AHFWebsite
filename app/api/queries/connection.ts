import { drizzle } from "drizzle-orm/d1";
import { getRuntimeEnv } from "../runtime";
import * as schema from "@db/schema";
import * as relations from "@db/relations";

const fullSchema = { ...schema, ...relations };

// Returns a Drizzle client bound to the Cloudflare D1 database for the current
// request's isolate. The D1 handle arrives via the Workers `env` binding, which
// is captured into the runtime by the fetch handler.
export function getDb() {
  const env = getRuntimeEnv();
  if (!env?.DB) {
    throw new Error(
      "D1 binding 'DB' is not available. This backend must run on Cloudflare Workers with a D1 binding named DB."
    );
  }
  return drizzle(env.DB as never, { schema: fullSchema });
}
