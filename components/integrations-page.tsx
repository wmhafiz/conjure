"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, ExternalLink, Check, Plus, Activity, Star } from "lucide-react"
import Link from "next/link"

interface Integration {
  id: string
  name: string
  description: string
  icon: string | React.ReactNode
  category: "health" | "fitness" | "productivity" | "data"
  connected: boolean
  lastSync?: string
  featured?: boolean
  href?: string
}

const integrations: Integration[] = [
  {
    id: "health_auto_export",
    name: "Health Auto Export",
    description: "Sync 150+ Apple Health metrics automatically via webhook",
    icon: <Activity className="w-5 h-5" />,
    category: "health",
    connected: true,
    lastSync: "3 min ago",
    featured: true,
    href: "/integrations/health-auto-export",
  },
  {
    id: "apple_health",
    name: "Apple Health",
    description: "Sync steps, sleep, heart rate, and more",
    icon: "🍎",
    category: "health",
    connected: true,
    lastSync: "5 min ago",
  },
  {
    id: "strava",
    name: "Strava",
    description: "Import runs, rides, and workouts",
    icon: "🏃",
    category: "fitness",
    connected: true,
    lastSync: "2 hours ago",
  },
  {
    id: "withings",
    name: "Withings",
    description: "Sync weight, body composition, and blood pressure",
    icon: "⚖️",
    category: "health",
    connected: true,
    lastSync: "Yesterday",
  },
  {
    id: "google_fit",
    name: "Google Fit",
    description: "Sync activity and health data",
    icon: "❤️",
    category: "health",
    connected: false,
  },
  {
    id: "fitbit",
    name: "Fitbit",
    description: "Import steps, sleep, and activity",
    icon: "⌚",
    category: "fitness",
    connected: false,
  },
  {
    id: "oura",
    name: "Oura Ring",
    description: "Sleep tracking and readiness scores",
    icon: "💍",
    category: "health",
    connected: false,
  },
  {
    id: "todoist",
    name: "Todoist",
    description: "Sync tasks and productivity data",
    icon: "✅",
    category: "productivity",
    connected: false,
  },
  {
    id: "notion",
    name: "Notion",
    description: "Link habits to Notion databases",
    icon: "📝",
    category: "productivity",
    connected: false,
  },
]

const categories = [
  { id: "health", name: "Health & Wellness" },
  { id: "fitness", name: "Fitness" },
  { id: "productivity", name: "Productivity" },
]

export function IntegrationsPage() {
  const connectedCount = integrations.filter((i) => i.connected).length
  const featuredIntegrations = integrations.filter((i) => i.featured)
  const regularIntegrations = integrations.filter((i) => !i.featured)

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground">Connect external services to automate data syncing</p>
        </div>
        <Button variant="outline" size="sm" className="bg-transparent">
          <RefreshCw className="w-4 h-4 mr-2" />
          Sync All
        </Button>
      </div>

      {/* Connected Status */}
      <div className="flex items-center gap-4 p-4 bg-secondary/50 border">
        <div className="w-12 h-12 bg-primary/20 flex items-center justify-center">
          <Check className="w-6 h-6 text-primary" />
        </div>
        <div>
          <p className="font-medium">{connectedCount} integrations connected</p>
          <p className="text-sm text-muted-foreground">Your data syncs automatically in the background</p>
        </div>
      </div>

      {featuredIntegrations.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" />
            <h2 className="text-lg font-semibold">Featured</h2>
          </div>
          {featuredIntegrations.map((integration) => (
            <Link
              key={integration.id}
              href={integration.href || "#"}
              className="block p-4 bg-gradient-to-r from-primary/10 to-transparent border border-primary/30 hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white">
                    {typeof integration.icon === "string" ? (
                      <span className="text-xl">{integration.icon}</span>
                    ) : (
                      integration.icon
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{integration.name}</h3>
                      {integration.connected && (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Connected</Badge>
                      )}
                      <Badge variant="outline" className="text-yellow-500 border-yellow-500/30">
                        <Star className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{integration.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {integration.connected && (
                    <span className="text-xs text-muted-foreground">Synced {integration.lastSync}</span>
                  )}
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Configure
                    <ExternalLink className="w-3 h-3 ml-2" />
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Categories */}
      {categories.map((category) => {
        const categoryIntegrations = regularIntegrations.filter((i) => i.category === category.id)
        if (categoryIntegrations.length === 0) return null

        return (
          <div key={category.id} className="space-y-3">
            <h2 className="text-lg font-semibold">{category.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryIntegrations.map((integration) => (
                <div key={integration.id} className="p-4 bg-card border flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary flex items-center justify-center text-xl">
                        {typeof integration.icon === "string" ? integration.icon : integration.icon}
                      </div>
                      <div>
                        <h3 className="font-medium">{integration.name}</h3>
                        <p className="text-xs text-muted-foreground">{integration.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    {integration.connected ? (
                      <>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                            Connected
                          </Badge>
                          <span className="text-xs text-muted-foreground">Synced {integration.lastSync}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="bg-transparent">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Connect
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {/* API Access */}
      <div className="p-4 bg-card border space-y-3">
        <h2 className="font-semibold">API Access</h2>
        <p className="text-sm text-muted-foreground">
          Access your data programmatically with our REST API. Generate API keys to integrate Conjure with your own
          applications.
        </p>
        <Button variant="outline" className="bg-transparent">
          Generate API Key
        </Button>
      </div>
    </div>
  )
}
