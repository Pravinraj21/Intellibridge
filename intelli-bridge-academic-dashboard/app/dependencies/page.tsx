'use client'

import dynamic from 'next/dynamic'
import { AppLayout } from '@/components/app-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockDependencyNodes } from '@/lib/mock-data'
import { Network } from 'lucide-react'

const DependencyGraph = dynamic(() => import('@/components/dependency-graph').then(mod => ({ default: mod.DependencyGraph })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 flex items-center justify-center bg-muted/30 rounded-lg">
      <div className="text-muted-foreground">Loading graph...</div>
    </div>
  ),
})

function getCouplingColor(coupling: number) {
  if (coupling <= 5) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
  if (coupling <= 8) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
  return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
}

function getCouplingLabel(coupling: number) {
  if (coupling <= 5) return 'Low Coupling'
  if (coupling <= 8) return 'Medium Coupling'
  return 'High Coupling'
}

export default function DependenciesPage() {
  const stats = {
    totalModules: mockDependencyNodes.length,
    highCoupling: mockDependencyNodes.filter((n) => n.couplingLevel > 8).length,
    lowCoupling: mockDependencyNodes.filter((n) => n.couplingLevel <= 5).length,
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-background py-12 px-6">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 space-y-3">
            <div className="inline-block px-3 py-1 rounded-full border border-secondary/30 bg-secondary/5">
              <p className="text-sm font-medium text-secondary">Dependency Graph</p>
            </div>
            <h1 className="text-5xl font-bold text-foreground">Module Dependencies</h1>
            <p className="text-xl text-muted-foreground">
              Interactive visualization of dependencies and coupling levels between modules
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'Total Modules', value: stats.totalModules, subtext: 'Modules detected', color: 'bg-primary/10' },
              { label: 'High Coupling', value: stats.highCoupling, subtext: 'Tightly coupled', color: 'bg-destructive/10' },
              { label: 'Low Coupling', value: stats.lowCoupling, subtext: 'Well isolated', color: 'bg-green-500/10' },
            ].map((stat, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300 ${stat.color}`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <div className="text-4xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.subtext}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Graph */}
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300 mb-12">
            <div className="px-8 py-6 border-b border-border/30">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-1">
                <Network className="h-6 w-6 text-secondary" />
                Dependency Graph
              </h2>
              <p className="text-muted-foreground text-sm">Drag nodes to explore, scroll to zoom. Node size represents coupling level.</p>
            </div>
            <div className="p-8 bg-muted/10 min-h-96">
              <DependencyGraph />
            </div>
          </div>

          {/* Legend and Module Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Legend */}
            <div className="rounded-xl border border-border/50 bg-card p-8 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-lg font-bold text-foreground mb-6">Legend</h3>
              <div className="space-y-6">
                {[
                  { color: 'bg-green-500', label: 'Low Coupling', desc: '1-5 dependencies' },
                  { color: 'bg-amber-500', label: 'Medium Coupling', desc: '6-8 dependencies' },
                  { color: 'bg-red-500', label: 'High Coupling', desc: '9+ dependencies' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full ${item.color} shadow-lg`}></div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Module List */}
            <div className="lg:col-span-2 rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="px-8 py-6 border-b border-border/30">
                <h3 className="text-lg font-bold text-foreground mb-1">Modules</h3>
                <p className="text-sm text-muted-foreground">All detected modules and their coupling levels</p>
              </div>
              <div className="px-8 py-6">
                <div className="space-y-3 max-h-96 overflow-y-auto pr-4 custom-scrollbar">
                  {mockDependencyNodes.map((node) => (
                    <div
                      key={node.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/30 bg-muted/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{node.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {node.type === 'module' ? 'Python Module' : 'Class/Function'}
                        </p>
                      </div>
                      <Badge className={`${getCouplingColor(node.couplingLevel)} rounded-full flex-shrink-0 ml-4`}>
                        {getCouplingLabel(node.couplingLevel)} ({node.couplingLevel})
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
