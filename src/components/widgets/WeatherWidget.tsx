import { useState, useEffect } from 'react'
import { Cloud, CloudRain, Sun, Wind, Thermometer, Droplets } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function WeatherWidget() {
  const [weather, setWeather] = useState({
    temp: 24,
    condition: 'Sunny',
    city: 'San Francisco',
    high: 28,
    low: 18,
    humidity: 45,
    wind: 12
  })

  // Mock data for now, could use Blink SDK data or fetch
  return (
    <Card className="p-6 rounded-2xl overflow-hidden relative group transition-all duration-300 hover:shadow-elegant border-white/10 glass dark:glass-dark">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Weather</p>
          <h3 className="text-2xl font-display font-bold">{weather.city}</h3>
        </div>
        <div className="p-3 rounded-xl bg-primary/10 text-primary">
          <Sun size={24} className="animate-pulse" />
        </div>
      </div>

      <div className="mt-6 flex items-end gap-4">
        <span className="text-6xl font-display font-bold tracking-tighter">{weather.temp}°</span>
        <div className="pb-2">
          <p className="text-lg font-medium text-foreground">{weather.condition}</p>
          <p className="text-sm text-muted-foreground font-medium">H:{weather.high}° L:{weather.low}°</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50">
          <Droplets size={18} className="text-primary" />
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium uppercase">Humidity</span>
            <span className="text-sm font-bold">{weather.humidity}%</span>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50">
          <Wind size={18} className="text-primary" />
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium uppercase">Wind</span>
            <span className="text-sm font-bold">{weather.wind} km/h</span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
    </Card>
  )
}
