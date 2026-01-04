import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "@/drizzle/schema"

/**
 * Global database connection singleton
 * In development, this connection is reused across hot reloads
 * In production, a connection pool is used
 */

let client: postgres.Sql | null = null

function getDbClient() {
  if (!client) {
    // Use individual environment variables if available (better for special characters)
    if (process.env.PG_HOST && process.env.PG_USER && process.env.PG_PASSWORD) {
      console.log('[DB] Connecting with individual params:', {
        host: process.env.PG_HOST,
        port: process.env.PG_PORT,
        database: process.env.PG_DATABASE,
        user: process.env.PG_USER,
        password: process.env.PG_PASSWORD ? '***' : 'MISSING',
      })
      client = postgres({
        host: process.env.PG_HOST,
        port: Number.parseInt(process.env.PG_PORT || "6543", 10),
        database: process.env.PG_DATABASE,
        user: process.env.PG_USER,
        password: process.env.PG_PASSWORD,
        max: 10,
        idle_timeout: 20,
        connect_timeout: 10,
      })
    } else {
      // Fallback to DATABASE_URL
      const connectionString = process.env.DATABASE_URL!
      console.log('[DB] Connecting with DATABASE_URL (individual params not available):', {
        hasPgHost: !!process.env.PG_HOST,
        hasPgUser: !!process.env.PG_USER,
        hasPgPassword: !!process.env.PG_PASSWORD,
        hasDatabaseUrl: !!process.env.DATABASE_URL,
      })
      client = postgres(connectionString, {
        max: 10,
        idle_timeout: 20,
        connect_timeout: 10,
      })
    }
  }
  return client
}

export const db = drizzle(getDbClient(), { schema })

/**
 * Raw SQL client - for query functions that need the postgres client directly
 */
export const sql = getDbClient()

/**
 * Close the database connection (useful for cleanup in tests)
 */
export async function closeDb() {
  if (client) {
    await client.end()
    client = null
  }
}
