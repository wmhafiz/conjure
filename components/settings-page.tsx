"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  User,
  Bell,
  Palette,
  Shield,
  Download,
  Trash2,
  Moon,
  Sun,
  Monitor,
  Smartphone,
  Mail,
  Clock,
} from "lucide-react"

export function SettingsPage() {
  const [interfaceMode, setInterfaceMode] = useState<"simple" | "sophisticated">("sophisticated")
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark")

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="profile">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="w-4 h-4 mr-2" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="privacy">
            <Shield className="w-4 h-4 mr-2" />
            Privacy
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4 space-y-4">
          <Card className="p-6 space-y-6">
            <h2 className="font-semibold">Profile Information</h2>
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-primary/20 flex items-center justify-center text-2xl font-bold">JD</div>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="bg-transparent">
                  Change Avatar
                </Button>
                <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max 2MB.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="John Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="john@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Input id="timezone" defaultValue="America/New_York" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="daystart">Day Start Time</Label>
                <Input id="daystart" type="time" defaultValue="05:00" />
              </div>
            </div>
            <Button>Save Changes</Button>
          </Card>

          <Card className="p-6 space-y-4">
            <h2 className="font-semibold">Subscription</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge className="bg-primary">Pro</Badge>
                <span className="text-sm text-muted-foreground">Renews on Jan 15, 2026</span>
              </div>
              <Button variant="outline" size="sm" className="bg-transparent">
                Manage Subscription
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4 space-y-4">
          <Card className="p-6 space-y-6">
            <h2 className="font-semibold">Notification Channels</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-xs text-muted-foreground">Receive notifications on your device</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-xs text-muted-foreground">Receive weekly summaries via email</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-6">
            <h2 className="font-semibold">Reminder Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Habit Reminders</p>
                    <p className="text-xs text-muted-foreground">Get reminded about pending habits</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Streak Alerts</p>
                    <p className="text-xs text-muted-foreground">Be notified when streaks are at risk</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Achievement Notifications</p>
                    <p className="text-xs text-muted-foreground">Celebrate milestones and achievements</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="mt-4 space-y-4">
          <Card className="p-6 space-y-6">
            <h2 className="font-semibold">Interface Mode</h2>
            <p className="text-sm text-muted-foreground">Choose how much detail you want to see in the interface.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setInterfaceMode("simple")}
                className={`p-4 border text-left ${
                  interfaceMode === "simple" ? "border-primary bg-primary/10" : "bg-secondary/50"
                }`}
              >
                <h3 className="font-medium mb-1">Simple Mode</h3>
                <p className="text-xs text-muted-foreground">
                  Clean interface focused on daily habits and basic tracking
                </p>
              </button>
              <button
                onClick={() => setInterfaceMode("sophisticated")}
                className={`p-4 border text-left ${
                  interfaceMode === "sophisticated" ? "border-primary bg-primary/10" : "bg-secondary/50"
                }`}
              >
                <h3 className="font-medium mb-1">Sophisticated Mode</h3>
                <p className="text-xs text-muted-foreground">Full access to analytics, rules, and advanced features</p>
              </button>
            </div>
          </Card>

          <Card className="p-6 space-y-6">
            <h2 className="font-semibold">Theme</h2>
            <div className="flex gap-3">
              <button
                onClick={() => setTheme("light")}
                className={`p-4 border flex flex-col items-center gap-2 ${
                  theme === "light" ? "border-primary bg-primary/10" : "bg-secondary/50"
                }`}
              >
                <Sun className="w-6 h-6" />
                <span className="text-sm">Light</span>
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`p-4 border flex flex-col items-center gap-2 ${
                  theme === "dark" ? "border-primary bg-primary/10" : "bg-secondary/50"
                }`}
              >
                <Moon className="w-6 h-6" />
                <span className="text-sm">Dark</span>
              </button>
              <button
                onClick={() => setTheme("system")}
                className={`p-4 border flex flex-col items-center gap-2 ${
                  theme === "system" ? "border-primary bg-primary/10" : "bg-secondary/50"
                }`}
              >
                <Monitor className="w-6 h-6" />
                <span className="text-sm">System</span>
              </button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="mt-4 space-y-4">
          <Card className="p-6 space-y-6">
            <h2 className="font-semibold">Data Management</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Export Data</p>
                    <p className="text-xs text-muted-foreground">Download all your data in JSON format</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="bg-transparent">
                  Export
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50">
                <div className="flex items-center gap-3">
                  <Trash2 className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="font-medium text-red-400">Delete Account</p>
                    <p className="text-xs text-muted-foreground">Permanently delete your account and all data</p>
                  </div>
                </div>
                <Button variant="destructive" size="sm">
                  Delete
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h2 className="font-semibold">Privacy Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Analytics</p>
                  <p className="text-xs text-muted-foreground">Help us improve by sharing anonymous usage data</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Public Profile</p>
                  <p className="text-xs text-muted-foreground">Allow others to see your achievements</p>
                </div>
                <Switch />
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
