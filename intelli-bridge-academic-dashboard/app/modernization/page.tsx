'use client'

import { AppLayout } from '@/components/app-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockModernizationSuggestions } from '@/lib/mock-data'
import { CheckCircle2, Lightbulb, AlertCircle, Zap } from 'lucide-react'

function getPriorityColor(priority: string) {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
    case 'low':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getSuggestionIcon(type: string) {
  switch (type) {
    case 'api':
      return <Zap className="h-5 w-5" />
    case 'refactor':
      return <AlertCircle className="h-5 w-5" />
    case 'containerize':
      return <CheckCircle2 className="h-5 w-5" />
    default:
      return <Lightbulb className="h-5 w-5" />
  }
}

export default function ModernizationPage() {
  const totalSuggestions = mockModernizationSuggestions.reduce(
    (acc, curr) => acc + curr.suggestions.length,
    0
  )

  const highPrioritySuggestions = mockModernizationSuggestions.reduce(
    (acc, curr) => acc + curr.suggestions.filter((s) => s.priority === 'high').length,
    0
  )

  return (
    <AppLayout>
      <div className="min-h-screen bg-background py-12 px-6">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 space-y-3">
            <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5">
              <p className="text-sm font-medium text-primary">Modernization Guide</p>
            </div>
            <h1 className="text-5xl font-bold text-foreground">Modernization Strategies</h1>
            <p className="text-xl text-muted-foreground">
              AI-recommended approaches for evolving your legacy Python systems
            </p>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'Suggestions', value: totalSuggestions, subtext: 'Actionable recommendations' },
              { label: 'High Priority', value: highPrioritySuggestions, subtext: 'Urgent tasks' },
              { label: 'Modules', value: mockModernizationSuggestions.length, subtext: 'Affected modules' },
            ].map((stat, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300 bg-primary/5">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <div className="text-4xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.subtext}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recommendations by Module */}
          <div className="space-y-6 mb-12">
            {mockModernizationSuggestions.map((suggestion) => (
              <div key={suggestion.module} className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="px-8 py-6 border-b border-border/30 bg-gradient-to-r from-primary/5 to-transparent">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-foreground font-mono mb-1">{suggestion.module}</h3>
                      <p className="text-sm text-muted-foreground">Risk Score: {suggestion.riskScore} out of 100</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary">{suggestion.riskScore}</div>
                      <p className="text-xs text-muted-foreground">Risk Level</p>
                    </div>
                  </div>
                </div>
                <div className="px-8 py-6">
                  <div className="space-y-4">
                    {suggestion.suggestions.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-border/30 bg-muted/20 p-5 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group"
                      >
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="mt-1 p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                              {getSuggestionIcon(item.type)}
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors capitalize">
                                {item.type === 'api'
                                  ? 'Expose as API'
                                  : item.type === 'refactor'
                                    ? 'Refactor'
                                    : 'Containerize'}
                              </h4>
                              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                          <Badge className={`${getPriorityColor(item.priority)} rounded-full flex-shrink-0`}>
                            {item.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs pl-11">
                          <p className="text-muted-foreground">
                            <span className="font-medium">Estimated Effort:</span> {item.estimatedEffort}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Implementation Guide */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 overflow-hidden mb-12">
            <div className="px-8 py-6 border-b border-primary/10">
              <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Lightbulb className="h-6 w-6 text-primary" />
                Implementation Strategy
              </h3>
            </div>
            <div className="px-8 py-8">
              <div className="space-y-6">
                {[
                  { title: 'Start with High-Priority Modules', desc: 'Focus on modules with high risk scores and high-priority suggestions first to maximize impact and address the most critical issues.' },
                  { title: 'Consider API Extraction First', desc: 'Exposing core functionality as APIs allows parallel modernization efforts while maintaining backward compatibility with existing systems.' },
                  { title: 'Refactor Incrementally', desc: 'Break large refactoring tasks into smaller iterations with comprehensive testing at each step to reduce risk and enable incremental delivery.' },
                  { title: 'Containerize Early', desc: 'Docker containerization enables consistent testing and deployment across different environments, simplifying the modernization process.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shadow-md">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-lg">{item.title}</h4>
                      <p className="text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Effort Estimation */}
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="px-8 py-6 border-b border-border/30">
              <h3 className="text-2xl font-bold text-foreground mb-1">Effort Estimation</h3>
              <p className="text-muted-foreground">Aggregate implementation time across all recommendations</p>
            </div>
            <div className="px-8 py-8">
              <div className="space-y-4">
                {[
                  { label: 'High Priority Tasks', time: '8-12 weeks', icon: '🔴' },
                  { label: 'Medium Priority Tasks', time: '4-6 weeks', icon: '🟡' },
                  { label: 'Low Priority Tasks', time: '2-3 weeks', icon: '🟢' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-4 rounded-lg border border-border/30 bg-muted/20 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200">
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                    <span className="text-sm font-bold text-primary">{item.time}</span>
                  </div>
                ))}
                <div className="border-t border-border/50 pt-6 mt-4 flex justify-between items-center bg-primary/5 p-4 rounded-lg">
                  <span className="font-semibold text-foreground">Total Estimate</span>
                  <span className="font-bold text-xl text-primary">14-21 weeks</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
