'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Moon, Sun, Upload, BarChart3, Network, AlertTriangle, Lightbulb, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/upload', icon: Upload, label: 'Upload' },
    { href: '/analysis', icon: BarChart3, label: 'Analysis' },
    { href: '/dependencies', icon: Network, label: 'Dependencies' },
    { href: '/risk', icon: AlertTriangle, label: 'Risk Assessment' },
    { href: '/modernization', icon: Lightbulb, label: 'Modernization' },
  ]

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border/50 bg-sidebar text-sidebar-foreground shadow-xl">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="border-b border-sidebar-border/50 px-6 py-6 bg-gradient-to-b from-sidebar-primary/10 to-transparent">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <span className="text-sm font-bold text-sidebar-primary-foreground">I</span>
            </div>
            <h1 className="text-xl font-bold text-sidebar-primary">IntelliBridge</h1>
          </div>
          <p className="text-xs text-sidebar-foreground/60 ml-10">AI-Assisted Analysis</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    'w-full justify-start gap-3 h-10 rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg hover:bg-sidebar-primary/90'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/30 hover:text-sidebar-primary'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{item.label}</span>
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Theme Toggle */}
        <div className="border-t border-sidebar-border/50 px-3 py-4 bg-gradient-to-t from-sidebar-accent/5 to-transparent">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-full justify-start gap-2 h-9 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/30 transition-colors"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" />
                <span className="text-sm">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" />
                <span className="text-sm">Dark Mode</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </aside>
  )
}
