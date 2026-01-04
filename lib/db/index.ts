import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "@/drizzle/schema"

/**
 * Global database connection singleton
 * In development, this connection is reused across hot reloads
 * In production, a connection pool is used
 */

const connectionString = process.env.DATABASE_URL!

let client: postgres.Sql | null = null

function getDbClient() {
  if (!client) {
    client = postgres(connectionString, {
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10,
    })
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
