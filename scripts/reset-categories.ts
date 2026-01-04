/**
 * Reset categories script - deletes old categories with wrong schema
 * Run with: npx tsx scripts/reset-categories.ts
 */

import postgres from "postgres"

const connection = {
  host: process.env.PG_HOST || "aws-1-ap-southeast-2.pooler.supabase.com",
  port: Number.parseInt(process.env.PG_PORT || "6543", 10),
  database: process.env.PG_DATABASE || "postgres",
  user: process.env.PG_USER || "postgres.nwubltjozrniosspqoaw",
  password: process.env.PG_PASSWORD || "oHiNBFnaE0LcVyHS",
}

async function resetCategories() {
  const sql = postgres(connection)

  console.log("Deleting old categories...")
  await sql`DELETE FROM habit_categories WHERE user_id = 'demo-user-001'`
  console.log("✅ Old categories deleted")

  await sql.end()
}

resetCategories().catch(console.error)
