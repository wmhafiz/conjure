"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, TrendingUp, Link, Zap } from "lucide-react"

const insights = [
  {
    type: "correlation",
    icon: Link,
    title: "Meditation & Sleep are strongly connected",
    description:
      "When you complete Morning Meditation, you're 82% more likely to have good sleep quality. Consider meditating earlier in the day for best results.",
    correlation: 0.82,
    habits: ["🧘 Meditation", "😴 Sleep"],
  },
  {
    type: "keystone",
    icon: Zap,
    title: "Exercise is your keystone habit",
    description:
      "Exercise has the highest centrality score (92%). It positively influences 5 other habits including sleep, hydration, and mood.",
    centrality: 0.92,
    habits: ["💪 Exercise"],
  },
  {
    type: "opportunity",
    icon: Lightbulb,
    title: "Habit stacking opportunity",
    description:
      "Reading and Journaling have a 71% correlation. Consider stacking them together - journal right after your reading session for better retention.",
    correlation: 0.71,
    habits: ["📚 Reading", "✍️ Journal"],
  },
  {
    type: "improvement",
    icon: TrendingUp,
    title: "Weekend completion is declining",
    description:
      "Your Saturday completion rate dropped to 65%. Consider setting reminders or adjusting weekend habits to be more achievable.",
    trend: "down",
    value: "65%",
  },
]

const getInsightColor = (type: string) => {
  switch (type) {
    case "correlation":
      return "bg-secondary/10 border-secondary/30"
    case "keystone":
      return "bg-primary/10 border-primary/30"
    case "opportunity":
      return "bg-accent/10 border-accent/30"
    case "improvement":
      return "bg-chart-4/10 border-chart-4/30"
    default:
      return "bg-muted"
  }
}

const getIconColor = (type: string) => {
  switch (type) {
    case "correlation":
      return "text-secondary"
    case "keystone":
      return "text-primary"
    case "opportunity":
      return "text-accent"
    case "improvement":
      return "text-chart-4"
    default:
      return "text-muted-foreground"
  }
}

export function CorrelationInsights() {
  return (
    <div className="space-y-4">
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-chart-4" />
            AI-Powered Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {insights.map((insight, index) => (
            <div key={index} className={`p-4 border ${getInsightColor(insight.type)}`}>
              <div className="flex items-start gap-3">
                <insight.icon className={`w-5 h-5 mt-0.5 shrink-0 ${getIconColor(insight.type)}`} />
                <div className="flex-1">
                  <h4 className="font-medium mb-1">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>

                  <div className="flex items-center gap-2 flex-wrap">
                    {insight.habits?.map((habit, idx) => (
                      <Badge key={idx} variant="outline">
                        {habit}
                      </Badge>
                    ))}
                    {insight.correlation && (
                      <Badge className="bg-secondary/20 text-secondary">
                        {(insight.correlation * 100).toFixed(0)}% correlation
                      </Badge>
                    )}
                    {insight.centrality && (
                      <Badge className="bg-primary/20 text-primary">
                        {(insight.centrality * 100).toFixed(0)}% centrality
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Correlation Matrix Preview */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Top Correlations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { habit1: "🧘 Meditation", habit2: "😴 Sleep", correlation: 0.82 },
              { habit1: "💪 Exercise", habit2: "🙂 Mood", correlation: 0.78 },
              { habit1: "📚 Reading", habit2: "✍️ Journal", correlation: 0.71 },
              { habit1: "💪 Exercise", habit2: "😴 Sleep", correlation: 0.68 },
              { habit1: "😴 Sleep", habit2: "📵 No Social", correlation: 0.62 },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-background border border-border">
                <div className="flex items-center gap-2">
                  <span>{item.habit1}</span>
                  <span className="text-muted-foreground">↔</span>
                  <span>{item.habit2}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-muted overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: `${item.correlation * 100}%` }} />
                  </div>
                  <span className="text-sm font-medium w-12 text-right">{(item.correlation * 100).toFixed(0)}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
