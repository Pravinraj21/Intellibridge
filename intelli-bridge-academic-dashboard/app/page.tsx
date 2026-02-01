import Link from 'next/link'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Code2, Network as GitNetwork, AlertCircle, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <AppLayout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="relative px-6 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            {/* Accent elements */}
            <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl opacity-40 pointer-events-none"></div>
            <div className="absolute bottom-20 left-10 w-60 h-60 rounded-full bg-secondary/10 blur-3xl opacity-30 pointer-events-none"></div>

            <div className="relative space-y-6">
              <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5">
                <p className="text-sm font-medium text-primary">AI-Powered Code Modernization</p>
              </div>

              <h1 className="text-6xl md:text-7xl font-bold text-foreground text-balance leading-tight">
                Modernize Legacy Python Systems with Intelligence
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground text-balance leading-relaxed max-w-3xl">
                IntelliBridge analyzes your monolithic Python codebase, identifies dependencies, assesses risks, and provides actionable modernization strategies powered by artificial intelligence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Link href="/upload">
                  <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8 text-base rounded-lg">
                    <Sparkles className="h-5 w-5" />
                    Start Analysis
                  </Button>
                </Link>
                <Link href="/analysis">
                  <Button size="lg" variant="outline" className="gap-2 h-12 px-8 text-base border-2 rounded-lg bg-transparent">
                    View Demo Results
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="px-6 py-20 border-t border-border/50">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Powerful Analysis Features</h2>
              <p className="text-lg text-muted-foreground">Everything you need to understand and modernize your legacy systems</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-8 hover:border-primary/50 hover:bg-card/50 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Code2 className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">Code Summarization</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      AI-generated summaries of functions and modules to understand functionality at a glance.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-8 hover:border-secondary/50 hover:bg-card/50 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <GitNetwork className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">Dependency Analysis</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Interactive visualization of module relationships and coupling levels to identify tightly coupled components.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-8 hover:border-accent/50 hover:bg-card/50 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <AlertCircle className="h-6 w-6 text-accent" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">Risk Assessment</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Comprehensive complexity metrics and risk scoring through dependency depth analysis and coupling patterns.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-8 hover:border-primary/50 hover:bg-card/50 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-300"></div>
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">Modernization Strategies</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      AI-recommended refactoring approaches for API exposure, containerization, and architectural improvements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="px-6 py-20 bg-primary/5 border-t border-border/50">
          <div className="mx-auto max-w-4xl">
            <div className="mb-16 text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">How IntelliBridge Works</h2>
              <p className="text-lg text-muted-foreground">Three simple steps to modernize your codebase</p>
            </div>

            <div className="space-y-8">
              {[
                { num: "01", title: "Upload Your Code", desc: "Submit Python files or complete projects in ZIP format for analysis." },
                { num: "02", title: "AI-Powered Analysis", desc: "Our AI engine analyzes code structure, patterns, and dependencies using advanced static analysis." },
                { num: "03", title: "Get Actionable Insights", desc: "Receive comprehensive reports with metrics, visualizations, and modernization recommendations." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6 md:gap-8">
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/20 border border-primary/30">
                      <span className="text-2xl font-bold text-primary">{step.num}</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
