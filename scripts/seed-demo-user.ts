/**
 * Seed script to create a demo user and default categories in the database
 * Run with: npx tsx scripts/seed-demo-user.ts
 */

import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import { users, habitCategories } from "@/drizzle/schema"

// Use connection parameters to avoid URL encoding issues
const connection = {
  host: process.env.PG_HOST || "aws-1-ap-southeast-2.pooler.supabase.com",
  port: Number.parseInt(process.env.PG_PORT || "6543", 10),
  database: process.env.PG_DATABASE || "postgres",
  user: process.env.PG_USER || "postgres.nwubltjozrniosspqoaw",
  password: process.env.PG_PASSWORD || "oHiNBFnaE0LcVyHS",
}

// Default categories to create
const DEFAULT_CATEGORIES = [
  { id: "wellness", name: "Wellness", icon: "🧘", color: "#10b981" },
  { id: "productivity", name: "Productivity", icon: "💼", color: "#3b82f6" },
  { id: "health", name: "Health", icon: "💪", color: "#ef4444" },
  { id: "learning", name: "Learning", icon: "📚", color: "#f59e0b" },
  { id: "social", name: "Social", icon: "👥", color: "#8b5cf6" },
  { id: "creativity", name: "Creativity", icon: "🎨", color: "#ec4899" },
  { id: "finance", name: "Finance", icon: "💰", color: "#06b6d4" },
  { id: "mindfullness", name: "Mindfulness", icon: "🧠", color: "#84cc16" },
  { id: "fitness", name: "Fitness", icon: "🏃", color: "#f97316" },
  { id: "other", name: "Other", icon: "📌", color: "#6b7280" },
]

async function seedDemoData() {
  const sql = postgres(connection)
  const db = drizzle(sql)

  console.log("Seeding database...")

  // Create demo user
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

  // Create default categories
  console.log("Creating default categories...")
  for (const category of DEFAULT_CATEGORIES) {
    try {
      await db.insert(habitCategories).values({
        id: category.id,
        userId: "demo-user-001",
        name: category.name,
        icon: category.icon,
        color: category.color,
      })
      console.log(`✅ Created category: ${category.name}`)
    } catch (error: any) {
      if (error.message && error.message.includes("duplicate key")) {
        console.log(`ℹ️  Category already exists: ${category.name}`)
      } else {
        console.error(`❌ Error creating category ${category.name}:`, error)
      }
    }
  }

  console.log("\n✅ Seeding completed!")

  await sql.end()
}

seedDemoData()
