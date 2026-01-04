"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Copy, Check, RefreshCw, AlertCircle, Wifi, Clock, Activity, Zap } from "lucide-react"

export function HaeConnectionStatus() {
  const [copied, setCopied] = useState(false)
  const webhookUrl = "https://app.conjure.io/api/v1/integrations/health-auto-export/sync"

  const handleCopy = () => {
    navigator.clipboard.writeText(webhookUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const syncStats = {
    status: "connected",
    lastSync: "3 minutes ago",
    nextSync: "in 27 minutes",
    metricsDetected: 18,
    workoutsToday: 2,
    syncFrequency: "Every 30 minutes",
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Connection Status Card */}
      <Card className="bg-card border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wifi className="w-5 h-5" />
            Connection Status
          </CardTitle>
          <CardDescription>Real-time sync status with Health Auto Export</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/30">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="font-medium text-green-400">Connected & Syncing</span>
            </div>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-secondary/50 border">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Clock className="w-4 h-4" />
                Last Sync
              </div>
              <p className="font-semibold">{syncStats.lastSync}</p>
            </div>
            <div className="p-3 bg-secondary/50 border">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <RefreshCw className="w-4 h-4" />
                Next Sync
              </div>
              <p className="font-semibold">{syncStats.nextSync}</p>
            </div>
            <div className="p-3 bg-secondary/50 border">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Activity className="w-4 h-4" />
                Metrics
              </div>
              <p className="font-semibold">{syncStats.metricsDetected} detected</p>
            </div>
            <div className="p-3 bg-secondary/50 border">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Zap className="w-4 h-4" />
                Workouts Today
              </div>
              <p className="font-semibold">{syncStats.workoutsToday}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              <RefreshCw className="w-4 h-4 mr-2" />
              Force Sync
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent text-destructive hover:text-destructive"
            >
              Disconnect
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Webhook Configuration Card */}
      <Card className="bg-card border">
        <CardHeader>
          <CardTitle>Webhook Configuration</CardTitle>
          <CardDescription>Use this URL in Health Auto Export app settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Webhook URL</Label>
            <div className="flex gap-2">
              <Input value={webhookUrl} readOnly className="font-mono text-sm bg-secondary/50" />
              <Button variant="outline" size="icon" onClick={handleCopy} className="shrink-0 bg-transparent">
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Copy this URL and paste it into your Health Auto Export automation settings
            </p>
          </div>

          <div className="space-y-2">
            <Label>Webhook Secret (Optional)</Label>
            <div className="flex gap-2">
              <Input
                type="password"
                value="sk_hae_••••••••••••"
                readOnly
                className="font-mono text-sm bg-secondary/50"
              />
              <Button variant="outline" size="icon" className="shrink-0 bg-transparent">
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">Add this to the custom headers in HAE for extra security</p>
          </div>

          <div className="p-3 bg-yellow-500/10 border border-yellow-500/30">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-yellow-400">HAE Premium Required</p>
                <p className="text-muted-foreground">
                  Automatic background sync requires Health Auto Export Premium ($4.99/mo or $44.99/yr)
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
