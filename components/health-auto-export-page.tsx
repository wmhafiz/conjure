"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, RefreshCw, ExternalLink, Settings, Activity, History, Link2, Zap } from "lucide-react"
import Link from "next/link"
import { HaeConnectionStatus } from "./hae-connection-status"
import { HaeMetricMappings } from "./hae-metric-mappings"
import { HaeSyncHistory } from "./hae-sync-history"
import { HaeSetupGuide } from "./hae-setup-guide"
import { HaeRulesConfig } from "./hae-rules-config"

export function HealthAutoExportPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isConnected] = useState(true)

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="gap-2 bg-transparent">
            <Link href="/integrations">
              <ArrowLeft className="w-4 h-4" />
              Back to Integrations
            </Link>
          </Button>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">Health Auto Export</h1>
                {isConnected ? (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Connected</Badge>
                ) : (
                  <Badge variant="secondary">Not Connected</Badge>
                )}
              </div>
              <p className="text-muted-foreground">Sync 150+ Apple Health metrics automatically</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent" asChild>
              <a
                href="https://apps.apple.com/app/health-auto-export/id1115567069"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4" />
                Get HAE App
              </a>
            </Button>
            <Button size="sm" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Test Sync
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="overview" className="gap-2 data-[state=active]:bg-secondary">
            <Settings className="w-4 h-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="mappings" className="gap-2 data-[state=active]:bg-secondary">
            <Link2 className="w-4 h-4" />
            Metric Mappings
          </TabsTrigger>
          <TabsTrigger value="rules" className="gap-2 data-[state=active]:bg-secondary">
            <Zap className="w-4 h-4" />
            Auto-Complete Rules
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2 data-[state=active]:bg-secondary">
            <History className="w-4 h-4" />
            Sync History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-6">
          <HaeConnectionStatus />
          <HaeSetupGuide />
        </TabsContent>

        <TabsContent value="mappings" className="mt-4">
          <HaeMetricMappings />
        </TabsContent>

        <TabsContent value="rules" className="mt-4">
          <HaeRulesConfig />
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <HaeSyncHistory />
        </TabsContent>
      </Tabs>
    </div>
  )
}
