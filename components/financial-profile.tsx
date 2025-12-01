"use client"

export default function FinancialProfile() {
  return (
    <section id="profile" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-secondary bg-secondary/20 px-4 py-2 rounded-full inline-block">
            📊 Perfil Financiero
          </span>
          <h2 className="text-4xl font-bold text-foreground mt-6">Tu historial de confianza</h2>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl border border-border shadow-xl p-8 sm:p-12">
          <div className="grid grid-cols-2 gap-8 mb-10">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Pagos a tiempo</p>
              <p className="text-4xl font-bold text-accent">92%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Grupos activos</p>
              <p className="text-4xl font-bold text-primary">2</p>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">Nivel de confianza</p>
              <p className="text-2xl font-bold text-primary">85/100</p>
            </div>
            <div className="relative h-4 bg-muted rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-500"
                style={{ width: "85%" }}
              ></div>
            </div>
            <p className="text-sm text-accent font-semibold">Excelente pagador ✓</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-10 pt-10 border-t border-border">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-2">Total pagado</p>
              <p className="text-xl font-bold text-foreground">$15,420</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-2">Ahorrado</p>
              <p className="text-xl font-bold text-accent">$2,340</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-2">Conflictos resueltos</p>
              <p className="text-xl font-bold text-primary">0</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
