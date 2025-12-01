"use client"

import { TrendingUp, Users, Lock } from "lucide-react"

export default function MockupCards() {
  return (
    <div className="relative w-full max-w-sm h-96">
      {/* Main Dashboard Card */}
      <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-6 space-y-4 border border-border transform -rotate-3 scale-95">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Gasto total del grupo</p>
            <p className="text-3xl font-bold text-foreground">$2,450</p>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Users size={24} className="text-primary" />
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-accent rounded-full"></div>
          </div>
          <p className="text-sm text-muted-foreground">3 de 4 personas pagaron</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-6 space-y-4 border border-border transform rotate-3 translate-y-20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Mi nivel de confianza</p>
            <p className="text-2xl font-bold text-foreground">85/100</p>
          </div>
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
            <TrendingUp size={24} className="text-accent" />
          </div>
        </div>
        <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
        <p className="text-sm text-accent font-semibold">Excelente pagador ✓</p>
      </div>

      {/* Login Preview Card */}
      <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-6 space-y-4 border border-border transform rotate-12 translate-y-40">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Lock size={20} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Acceso seguro</p>
            <p className="font-semibold text-foreground">Login protegido</p>
          </div>
        </div>
        <div className="pt-2 space-y-2">
          <div className="h-3 bg-muted rounded w-3/4"></div>
          <div className="h-3 bg-muted rounded w-1/2"></div>
        </div>
      </div>
    </div>
  )
}
