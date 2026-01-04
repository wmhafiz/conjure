import type { Config } from "drizzle-kit"

export default {
  schema: "./drizzle/schema",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://postgres.nwubltjozrniosspqoaw:3AK7Vyx%24WJ6s9%2A@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres",
  },
} satisfies Config
