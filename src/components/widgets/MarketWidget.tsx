import { TrendingUp, TrendingDown, ArrowRight, Wallet } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const assets = [
  { symbol: 'BTC', name: 'Bitcoin', price: '$64,281.00', change: '+2.4%', up: true },
  { symbol: 'ETH', name: 'Ethereum', price: '$3,421.15', change: '-0.8%', up: false },
  { symbol: 'AAPL', name: 'Apple Inc.', price: '$178.22', change: '+1.2%', up: true },
  { symbol: 'TSLA', name: 'Tesla', price: '$165.10', change: '-4.2%', up: false },
]

export function MarketWidget() {
  return (
    <Card className="p-6 rounded-2xl flex flex-col transition-all duration-300 hover:shadow-elegant border-white/10 glass dark:glass-dark">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Financials</p>
          <h3 className="text-2xl font-display font-bold flex items-center gap-2">
            <Wallet size={24} className="text-primary" />
            Market
          </h3>
        </div>
        <button className="p-2 rounded-xl bg-secondary/50 hover:bg-secondary text-muted-foreground transition-all">
          <ArrowRight size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {assets.map((asset) => (
          <div key={asset.symbol} className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center font-bold text-xs group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                {asset.symbol}
              </div>
              <div>
                <p className="text-sm font-bold">{asset.name}</p>
                <p className="text-xs text-muted-foreground font-medium">{asset.symbol}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold">{asset.price}</p>
              <div className={cn(
                "flex items-center justify-end gap-1 text-xs font-bold",
                asset.up ? "text-emerald-500" : "text-rose-500"
              )}>
                {asset.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {asset.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-bold text-primary uppercase">Total Balance</span>
          <span className="text-xs text-emerald-500 font-bold">+8.4%</span>
        </div>
        <p className="text-2xl font-display font-bold">$124,592.40</p>
      </div>
    </Card>
  )
}
