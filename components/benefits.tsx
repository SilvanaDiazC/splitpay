"use client"

import { Card } from "@/components/ui/card"
import { Clock, Database, TrendingUp } from "lucide-react"

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: "Ahorra tiempo",
      description: "Evita discusiones y cálculos manuales. Todo automático y preciso.",
    },
    {
      icon: Database,
      title: "Historial centralizado",
      description: "Todo tu historial en un solo lugar. Acceso rápido a transacciones pasadas.",
    },
    {
      icon: TrendingUp,
      title: "Salud financiera",
      description: "Mejora tu score con pagos a tiempo y transparencia total.",
    },
  ]

  return (
    <section id="benefits" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full inline-block">
            💡 Beneficios
          </span>
          <h2 className="text-4xl font-bold text-foreground mt-6">Por qué elegir SplitPay</h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card
                key={index}
                className="p-8 bg-gradient-to-br from-white to-primary/5 border border-border rounded-3xl hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-primary/15 rounded-2xl flex items-center justify-center mb-6">
                  <Icon size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{benefit.title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
