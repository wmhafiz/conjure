"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Download, Settings, Link2, Zap, Check } from "lucide-react"

const steps = [
  {
    number: 1,
    title: "Install Health Auto Export",
    description: "Download the HAE app from the App Store and grant Apple Health access",
    icon: Download,
    completed: true,
  },
  {
    number: 2,
    title: "Configure Webhook",
    description: "Go to HAE Settings → Automations → Add New, select REST API and paste the webhook URL above",
    icon: Settings,
    completed: true,
  },
  {
    number: 3,
    title: "Select Metrics",
    description: "Choose which health metrics to export (steps, heart rate, sleep, etc.)",
    icon: Link2,
    completed: true,
  },
  {
    number: 4,
    title: "Set Sync Frequency",
    description: "Configure how often HAE sends data (recommended: every 30 minutes)",
    icon: Zap,
    completed: false,
  },
]

export function HaeSetupGuide() {
  return (
    <Card className="bg-card border">
      <CardHeader>
        <CardTitle>Setup Guide</CardTitle>
        <CardDescription>Follow these steps to connect Health Auto Export to Conjure</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`flex items-start gap-4 p-4 border ${step.completed ? "bg-green-500/5 border-green-500/20" : "bg-secondary/30"}`}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center shrink-0 ${step.completed ? "bg-green-500" : "bg-secondary border"}`}
              >
                {step.completed ? (
                  <Check className="w-4 h-4 text-white" />
                ) : (
                  <span className="text-sm font-bold">{step.number}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={`font-medium ${step.completed ? "text-green-400" : ""}`}>{step.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
              </div>
              <step.icon
                className={`w-5 h-5 shrink-0 ${step.completed ? "text-green-400" : "text-muted-foreground"}`}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button variant="outline" className="flex-1 gap-2 bg-transparent" asChild>
            <a href="https://www.healthexportapp.com" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
              HAE Documentation
            </a>
          </Button>
          <Button variant="outline" className="flex-1 gap-2 bg-transparent" asChild>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
              Video Tutorial
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
