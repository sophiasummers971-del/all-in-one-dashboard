import { useBlinkAuth } from '@blinkdotnew/react'
import { blink } from '@/lib/blink'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, LogIn } from 'lucide-react'

export function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-md w-full glass p-8 rounded-2xl border-white/10 space-y-8 animate-fade-in">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4 shadow-elegant">
            <LayoutDashboard size={32} />
          </div>
          <h1 className="text-3xl font-display font-bold">All-In-One Dashboard</h1>
          <p className="text-muted-foreground">Centralize your world in one intuitive interface.</p>
        </div>

        <div className="space-y-4">
          <Button 
            className="w-full h-12 text-lg font-medium shadow-elegant hover:scale-[1.02] transition-transform"
            onClick={() => blink.auth.login(window.location.href)}
          >
            <LogIn className="mr-2 h-5 w-5" />
            Continue with Blink
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            By continuing, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  )
}
