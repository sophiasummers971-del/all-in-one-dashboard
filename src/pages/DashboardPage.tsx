import { WeatherWidget } from '@/components/widgets/WeatherWidget'
import { TasksWidget } from '@/components/widgets/TasksWidget'
import { AnalyticsWidget } from '@/components/widgets/AnalyticsWidget'
import { NotesWidget } from '@/components/widgets/NotesWidget'
import { MarketWidget } from '@/components/widgets/MarketWidget'
import { useBlinkAuth } from '@blinkdotnew/react'
import { Sparkles } from 'lucide-react'

export function DashboardPage() {
  const { user } = useBlinkAuth()

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <section className="space-y-2">
        <div className="flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-xs">
          <Sparkles size={14} />
          Welcome back
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
          Hello, {user?.displayName || 'Adventurer'}
        </h1>
        <p className="text-muted-foreground text-lg font-medium max-w-2xl">
          Here's what's happening in your world today. All your key information and tools in one place.
        </p>
      </section>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
        {/* Row 1 */}
        <WeatherWidget />
        <TasksWidget />
        <MarketWidget />

        {/* Row 2 */}
        <AnalyticsWidget />
        <NotesWidget />
      </div>

      {/* Footer / Status */}
      <footer className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-medium">
        <p>© 2026 Verve Dashboard. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-primary transition-colors">Documentation</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </footer>
    </div>
  )
}
