/**
 * Seed script to create a demo user in the database
 * Run with: npx tsx scripts/seed-demo-user.ts
 */

import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import { users } from "@/drizzle/schema"

// Use connection parameters to avoid URL encoding issues
const connection = {
  host: "aws-1-ap-southeast-2.pooler.supabase.com",
  port: 6543,
  database: "postgres",
  user: "postgres.nwubltjozrniosspqoaw",
  password: "3AK7Vyx$WJ6s9*", // Special chars: $ and *
}

async function seedDemoUser() {
  const sql = postgres(connection)
  const db = drizzle(sql)

  console.log("Creating demo user...")

  try {
    await db.insert(users).values({
      id: "demo-user-001",
      email: "demo@conjure.app",
      name: "Demo User",
      timezone: "UTC",
    })
    console.log("✅ Demo user created successfully!")
  } catch (error: any) {
    if (error.message && error.message.includes("duplicate key")) {
      console.log("ℹ️  Demo user already exists")
    } else {
      console.error("❌ Error creating demo user:", error)
      throw error
    }
  }

  await sql.end()
}

seedDemoUser()
