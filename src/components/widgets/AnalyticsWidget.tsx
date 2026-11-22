import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'
import { Card } from '@/components/ui/card'
import { TrendingUp, ArrowUpRight, Users, Eye, MousePointer2 } from 'lucide-react'

const data = [
  { name: 'Mon', views: 4000, users: 2400 },
  { name: 'Tue', views: 3000, users: 1398 },
  { name: 'Wed', views: 2000, users: 9800 },
  { name: 'Thu', views: 2780, users: 3908 },
  { name: 'Fri', views: 1890, users: 4800 },
  { name: 'Sat', views: 2390, users: 3800 },
  { name: 'Sun', views: 3490, users: 4300 },
]

export function AnalyticsWidget() {
  return (
    <Card className="p-6 rounded-2xl transition-all duration-300 hover:shadow-elegant border-white/10 glass dark:glass-dark lg:col-span-2">
      <div className="flex justify-between items-start mb-8">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Growth</p>
          <h3 className="text-2xl font-display font-bold flex items-center gap-2">
            <TrendingUp size={24} className="text-primary" />
            Performance
          </h3>
        </div>
        <div className="flex items-center gap-2 text-primary bg-primary/10 px-3 py-1 rounded-full text-xs font-bold">
          <ArrowUpRight size={14} />
          +12.5% this week
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-4 rounded-xl bg-secondary/30 border border-white/5 flex items-center gap-4 group hover:bg-secondary/50 transition-colors">
          <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
            <Users size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Users</p>
            <p className="text-xl font-bold">12,842</p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-secondary/30 border border-white/5 flex items-center gap-4 group hover:bg-secondary/50 transition-colors">
          <div className="p-3 rounded-lg bg-accent/10 text-accent group-hover:scale-110 transition-transform">
            <Eye size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Views</p>
            <p className="text-xl font-bold">48,201</p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-secondary/30 border border-white/5 flex items-center gap-4 group hover:bg-secondary/50 transition-colors">
          <div className="p-3 rounded-lg bg-orange-500/10 text-orange-500 group-hover:scale-110 transition-transform">
            <MousePointer2 size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase">Clicks</p>
            <p className="text-xl font-bold">2,491</p>
          </div>
        </div>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12, fontWeight: 500 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12, fontWeight: 500 }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              itemStyle={{ color: 'hsl(var(--primary))', fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="views" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorViews)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
