'use client'

import { AppLayout } from '@/components/app-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { mockCodeAnalysis } from '@/lib/mock-data'

function getComplexityColor(complexity: number) {
  if (complexity <= 5) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
  if (complexity <= 10) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
  return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
}

function getComplexityLabel(complexity: number) {
  if (complexity <= 5) return 'Low'
  if (complexity <= 10) return 'Medium'
  return 'High'
}

export default function AnalysisPage() {
  const stats = {
    totalFiles: 5,
    totalFunctions: mockCodeAnalysis.length,
    avgComplexity:
      (mockCodeAnalysis.reduce((acc, curr) => acc + curr.complexity, 0) /
        mockCodeAnalysis.length).toFixed(1),
    avgDependencies:
      (mockCodeAnalysis.reduce((acc, curr) => acc + curr.dependencies, 0) /
        mockCodeAnalysis.length).toFixed(1),
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-background py-12 px-6">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 space-y-3">
            <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5">
              <p className="text-sm font-medium text-primary">Analysis Results</p>
            </div>
            <h1 className="text-5xl font-bold text-foreground">Code Summary Report</h1>
            <p className="text-xl text-muted-foreground">
              AI-powered analysis of your Python codebase with detailed metrics and insights
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Total Files', value: stats.totalFiles, subtext: 'Python modules' },
              { label: 'Functions', value: stats.totalFunctions, subtext: 'Functions found' },
              { label: 'Avg Complexity', value: stats.avgComplexity, subtext: 'Cyclomatic' },
              { label: 'Avg Dependencies', value: stats.avgDependencies, subtext: 'Coupled modules' },
            ].map((stat, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <div className="text-4xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.subtext}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Analysis Table */}
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="px-8 py-6 border-b border-border/30">
              <h2 className="text-2xl font-bold text-foreground mb-1">Function Analysis</h2>
              <p className="text-muted-foreground">Detailed breakdown of functions with AI-generated summaries</p>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-b border-border/50">
                    <TableHead className="h-12">File</TableHead>
                    <TableHead className="h-12">Function</TableHead>
                    <TableHead className="h-12">Summary</TableHead>
                    <TableHead className="text-right h-12">LOC</TableHead>
                    <TableHead className="text-right h-12">Complexity</TableHead>
                    <TableHead className="text-right h-12">Dependencies</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockCodeAnalysis.map((item, idx) => (
                    <TableRow key={item.id} className="border-b border-border/20 hover:bg-muted/50 transition-colors duration-200">
                      <TableCell className="font-mono text-sm text-primary">
                        {item.fileName}
                      </TableCell>
                      <TableCell className="font-mono text-sm font-medium text-foreground">
                        {item.functionName}
                      </TableCell>
                      <TableCell className="max-w-md">
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {item.summary}
                        </p>
                      </TableCell>
                      <TableCell className="text-right text-sm font-medium">{item.linesOfCode}</TableCell>
                      <TableCell className="text-right">
                        <Badge className={`${getComplexityColor(item.complexity)} rounded-full`}>
                          {getComplexityLabel(item.complexity)} ({item.complexity})
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm font-medium">{item.dependencies}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Information Section */}
          <div className="mt-12 rounded-xl border border-primary/20 bg-primary/5 p-8">
            <h3 className="text-lg font-semibold text-foreground mb-3">About These Insights</h3>
            <p className="text-muted-foreground leading-relaxed">
              The analysis and summaries shown above are AI-generated based on comprehensive code examination. In production, these would be powered by advanced machine learning models that understand Python syntax and semantics. The metrics help identify high-complexity functions, tight coupling, and modernization opportunities.
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
