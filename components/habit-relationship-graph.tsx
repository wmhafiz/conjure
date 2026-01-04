"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react"

interface HabitNode {
  id: string
  name: string
  emoji: string
  x: number
  y: number
  completionRate: number
  centrality: number
}

interface HabitEdge {
  source: string
  target: string
  correlation: number
}

const mockNodes: HabitNode[] = [
  { id: "1", name: "Meditation", emoji: "🧘", x: 300, y: 200, completionRate: 92, centrality: 0.85 },
  { id: "2", name: "Exercise", emoji: "💪", x: 450, y: 150, completionRate: 78, centrality: 0.92 },
  { id: "3", name: "Reading", emoji: "📚", x: 200, y: 300, completionRate: 85, centrality: 0.6 },
  { id: "4", name: "Journal", emoji: "✍️", x: 350, y: 350, completionRate: 65, centrality: 0.55 },
  { id: "5", name: "Sleep", emoji: "😴", x: 500, y: 300, completionRate: 70, centrality: 0.78 },
  { id: "6", name: "Hydration", emoji: "💧", x: 150, y: 150, completionRate: 88, centrality: 0.45 },
  { id: "7", name: "No Social", emoji: "📵", x: 450, y: 400, completionRate: 55, centrality: 0.3 },
]

const mockEdges: HabitEdge[] = [
  { source: "1", target: "2", correlation: 0.82 },
  { source: "1", target: "5", correlation: 0.75 },
  { source: "2", target: "5", correlation: 0.68 },
  { source: "3", target: "4", correlation: 0.71 },
  { source: "1", target: "3", correlation: 0.55 },
  { source: "2", target: "6", correlation: 0.45 },
  { source: "5", target: "7", correlation: 0.62 },
  { source: "1", target: "4", correlation: 0.58 },
]

export function HabitRelationshipGraph() {
  const [correlationThreshold, setCorrelationThreshold] = useState([0.5])
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const svgRef = useRef<SVGSVGElement>(null)

  const filteredEdges = mockEdges.filter((edge) => edge.correlation >= correlationThreshold[0])

  const getNodeSize = (centrality: number) => {
    return 20 + centrality * 30
  }

  const getEdgeColor = (correlation: number) => {
    if (correlation >= 0.7) return "stroke-secondary"
    if (correlation >= 0.5) return "stroke-primary"
    return "stroke-muted-foreground"
  }

  const getEdgeWidth = (correlation: number) => {
    return 1 + correlation * 4
  }

  const connectedNodes = selectedNode
    ? new Set(
        filteredEdges
          .filter((e) => e.source === selectedNode || e.target === selectedNode)
          .flatMap((e) => [e.source, e.target]),
      )
    : null

  return (
    <div className="space-y-4">
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Habit Relationship Graph</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
                className="bg-transparent"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm text-muted-foreground w-12 text-center">{Math.round(zoom * 100)}%</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
                className="bg-transparent"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => setZoom(1)} className="bg-transparent">
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Correlation Threshold Slider */}
          <div className="mb-4 flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Correlation Threshold:</span>
            <Slider
              value={correlationThreshold}
              onValueChange={setCorrelationThreshold}
              min={0}
              max={1}
              step={0.1}
              className="w-48"
            />
            <span className="text-sm font-medium">{correlationThreshold[0].toFixed(1)}</span>
          </div>

          {/* Graph SVG */}
          <div className="relative bg-background border border-border overflow-hidden" style={{ height: 500 }}>
            <svg
              ref={svgRef}
              width="100%"
              height="100%"
              viewBox={`0 0 ${600 / zoom} ${500 / zoom}`}
              className="transition-all"
            >
              {/* Edges */}
              {filteredEdges.map((edge, index) => {
                const sourceNode = mockNodes.find((n) => n.id === edge.source)
                const targetNode = mockNodes.find((n) => n.id === edge.target)
                if (!sourceNode || !targetNode) return null

                const isHighlighted =
                  !selectedNode || connectedNodes?.has(edge.source) || connectedNodes?.has(edge.target)

                return (
                  <line
                    key={index}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    className={cn(getEdgeColor(edge.correlation), !isHighlighted && "opacity-20")}
                    strokeWidth={getEdgeWidth(edge.correlation)}
                  />
                )
              })}

              {/* Nodes */}
              {mockNodes.map((node) => {
                const size = getNodeSize(node.centrality)
                const isHighlighted = !selectedNode || selectedNode === node.id || connectedNodes?.has(node.id)

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    className={cn("cursor-pointer transition-opacity", !isHighlighted && "opacity-30")}
                    onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                  >
                    <circle
                      r={size}
                      className={cn(
                        "fill-card stroke-2",
                        selectedNode === node.id ? "stroke-primary" : "stroke-border",
                      )}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-2xl pointer-events-none"
                      style={{ fontSize: size * 0.8 }}
                    >
                      {node.emoji}
                    </text>
                    <text
                      y={size + 15}
                      textAnchor="middle"
                      className="fill-foreground text-xs font-medium pointer-events-none"
                    >
                      {node.name}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-secondary rounded-full" />
                <span className="text-xs text-muted-foreground">Strong ({">"}0.7)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full" />
                <span className="text-xs text-muted-foreground">Moderate (0.5-0.7)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-muted-foreground rounded-full" />
                <span className="text-xs text-muted-foreground">Weak ({"<"}0.5)</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Node size = habit centrality (influence)</p>
          </div>
        </CardContent>
      </Card>

      {/* Selected Node Details */}
      {selectedNode && (
        <Card className="bg-card border-border border-primary">
          <CardContent className="p-4">
            {(() => {
              const node = mockNodes.find((n) => n.id === selectedNode)
              if (!node) return null

              const connections = filteredEdges
                .filter((e) => e.source === selectedNode || e.target === selectedNode)
                .map((e) => {
                  const otherId = e.source === selectedNode ? e.target : e.source
                  const otherNode = mockNodes.find((n) => n.id === otherId)
                  return { node: otherNode, correlation: e.correlation }
                })
                .sort((a, b) => b.correlation - a.correlation)

              return (
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{node.emoji}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{node.name}</h3>
                    <div className="flex gap-4 mt-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Completion: </span>
                        <span className="font-medium">{node.completionRate}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Centrality: </span>
                        <span className="font-medium">{(node.centrality * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                    {connections.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-muted-foreground mb-2">Connected habits:</p>
                        <div className="flex flex-wrap gap-2">
                          {connections.map((conn, idx) => (
                            <Badge key={idx} variant="outline" className="gap-1">
                              {conn.node?.emoji} {conn.node?.name}
                              <span className="text-muted-foreground">({(conn.correlation * 100).toFixed(0)}%)</span>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
