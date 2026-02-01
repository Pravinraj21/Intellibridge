'use client'

import { AppLayout } from '@/components/app-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockRiskMetrics } from '@/lib/mock-data'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  LineChart,
  Line,
} from 'recharts'

function getRiskColor(risk: string) {
  switch (risk) {
    case 'high':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
    case 'low':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function RiskPage() {
  const highRiskModules = mockRiskMetrics.filter((m) => m.classification === 'high').length
  const mediumRiskModules = mockRiskMetrics.filter((m) => m.classification === 'medium').length
  const lowRiskModules = mockRiskMetrics.filter((m) => m.classification === 'low').length

  // Prepare data for scatter plot
  const scatterData = mockRiskMetrics.map((m) => ({
    name: m.module,
    complexity: m.complexity,
    riskScore: m.riskScore,
    classification: m.classification,
  }))

  // Prepare data for bar chart
  const barData = mockRiskMetrics.map((m) => ({
    name: m.module.substring(0, 12),
    linesOfCode: m.linesOfCode,
    complexity: m.complexity,
    dependencyDepth: m.dependencyDepth,
  }))

  // Prepare data for line chart (sorted by risk)
  const sortedMetrics = [...mockRiskMetrics].sort((a, b) => a.riskScore - b.riskScore)
  const lineData = sortedMetrics.map((m) => ({
    name: m.module.substring(0, 8),
    riskScore: m.riskScore,
  }))

  return (
    <AppLayout>
      <div className="min-h-screen bg-background py-12 px-6">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 space-y-3">
            <div className="inline-block px-3 py-1 rounded-full border border-accent/30 bg-accent/5">
              <p className="text-sm font-medium text-accent">Risk Analysis</p>
            </div>
            <h1 className="text-5xl font-bold text-foreground">Risk & Complexity</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive analysis of code complexity, dependencies, and risk metrics
            </p>
          </div>

          {/* Risk Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'High Risk', value: highRiskModules, subtext: 'Requires attention', color: 'bg-red-500/10', accent: 'text-red-600' },
              { label: 'Medium Risk', value: mediumRiskModules, subtext: 'Refactor needed', color: 'bg-amber-500/10', accent: 'text-amber-600' },
              { label: 'Low Risk', value: lowRiskModules, subtext: 'Well-structured', color: 'bg-green-500/10', accent: 'text-green-600' },
            ].map((stat, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 hover:border-accent/30 hover:shadow-lg transition-all duration-300 ${stat.color}`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <div className={`text-4xl font-bold ${stat.accent}`}>{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.subtext}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {/* Risk vs Complexity Chart */}
            <div className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="px-8 py-6 border-b border-border/30">
                <h3 className="text-lg font-bold text-foreground mb-1">Risk vs Complexity</h3>
                <p className="text-sm text-muted-foreground">Relationship between complexity and risk score</p>
              </div>
              <div className="p-8 bg-muted/5">
                <ResponsiveContainer width="100%" height={320}>
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                    <XAxis dataKey="complexity" name="Complexity" stroke="rgba(0,0,0,0.5)" />
                    <YAxis dataKey="riskScore" name="Risk Score" stroke="rgba(0,0,0,0.5)" />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }} />
                    <Scatter
                      name="Low Risk"
                      data={scatterData.filter((d) => d.classification === 'low')}
                      fill="#10b981"
                      opacity={0.8}
                    />
                    <Scatter
                      name="Medium Risk"
                      data={scatterData.filter((d) => d.classification === 'medium')}
                      fill="#f59e0b"
                      opacity={0.8}
                    />
                    <Scatter
                      name="High Risk"
                      data={scatterData.filter((d) => d.classification === 'high')}
                      fill="#ef4444"
                      opacity={0.8}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Metrics Comparison */}
            <div className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="px-8 py-6 border-b border-border/30">
                <h3 className="text-lg font-bold text-foreground mb-1">Code Metrics</h3>
                <p className="text-sm text-muted-foreground">Lines of code, complexity, and dependency depth</p>
              </div>
              <div className="p-8 bg-muted/5">
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                    <XAxis dataKey="name" stroke="rgba(0,0,0,0.5)" />
                    <YAxis stroke="rgba(0,0,0,0.5)" />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }} />
                    <Legend />
                    <Bar dataKey="linesOfCode" fill="#3b82f6" name="LOC" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="complexity" fill="#8b5cf6" name="Complexity" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="dependencyDepth" fill="#ec4899" name="Depth" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Risk Distribution */}
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300 mb-12">
            <div className="px-8 py-6 border-b border-border/30">
              <h3 className="text-lg font-bold text-foreground mb-1">Risk Distribution</h3>
              <p className="text-sm text-muted-foreground">Modules ranked by risk score</p>
            </div>
            <div className="p-8 bg-muted/5">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                  <XAxis dataKey="name" stroke="rgba(0,0,0,0.5)" />
                  <YAxis stroke="rgba(0,0,0,0.5)" />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }} />
                  <Line
                    type="monotone"
                    dataKey="riskScore"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={{ fill: '#f59e0b', r: 5, strokeWidth: 2, stroke: 'var(--card)' }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Risk Table */}
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="px-8 py-6 border-b border-border/30">
              <h3 className="text-lg font-bold text-foreground mb-1">Detailed Assessment</h3>
              <p className="text-sm text-muted-foreground">Complete breakdown of all modules</p>
            </div>
            <div className="px-8 py-6">
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                {mockRiskMetrics.map((metric) => (
                  <div
                    key={metric.module}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/30 bg-muted/30 hover:border-accent/50 hover:bg-accent/5 transition-all duration-200 group"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors">{metric.module}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mt-1">
                        <span>LOC: {metric.linesOfCode}</span>
                        <span>Complexity: {metric.complexity}</span>
                        <span>Depth: {metric.dependencyDepth}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                      <div className="text-right">
                        <p className="font-bold text-lg text-accent">{metric.riskScore}</p>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>
                      <Badge className={`${getRiskColor(metric.classification)} rounded-full`}>
                        {metric.classification.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
