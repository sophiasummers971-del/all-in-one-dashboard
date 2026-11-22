import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  CheckSquare, 
  CloudSun, 
  Settings, 
  LogOut,
  ChevronRight,
  TrendingUp,
  FileText
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { blink } from '@/lib/blink'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/' },
  { icon: CheckSquare, label: 'Tasks', href: '/tasks' },
  { icon: CloudSun, label: 'Weather', href: '/weather' },
  { icon: TrendingUp, label: 'Market', href: '/market' },
  { icon: FileText, label: 'Notes', href: '/notes' },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 h-screen border-r bg-card flex flex-col transition-all duration-300">
      <div className="h-16 flex items-center px-6 border-b">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <LayoutDashboard size={18} />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">Verve</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-elegant" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={cn("transition-colors", isActive ? "text-primary-foreground" : "group-hover:text-primary")} />
                <span className="font-medium">{item.label}</span>
              </div>
              {isActive && <ChevronRight size={16} />}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t space-y-4">
        <Link
          to="/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-muted-foreground hover:bg-secondary hover:text-foreground",
            location.pathname === '/settings' && "bg-secondary text-foreground"
          )}
        >
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </Link>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 px-3 py-2.5 h-auto rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={() => blink.auth.logout()}
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </Button>
      </div>
    </aside>
  )
}
