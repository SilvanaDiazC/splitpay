"use client"

import { Card } from "@/components/ui/card"
import { Users, ReceiptText, Split, Bell, Zap, BarChart3, Shield, FileJson } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Users,
      title: "Crear y gestionar grupos",
      description: "Organiza tus gastos por proyecto, viaje o evento.",
    },
    {
      icon: ReceiptText,
      title: "Registrar gastos",
      description: "Manualmente o con OCR para cargar fotos de recibos.",
    },
    {
      icon: Split,
      title: "División automática",
      description: "Divide gastos equitativamente entre los miembros.",
    },
    {
      icon: Bell,
      title: "Recordatorios con IA",
      description: "Notificaciones inteligentes para no olvidar pagos.",
    },
    {
      icon: Zap,
      title: "Integración Yape/Plin",
      description: "Conecta directamente con plataformas de pago peruanas.",
    },
    {
      icon: BarChart3,
      title: "Panel de control visual",
      description: "Visualiza todos los gastos con gráficos en tiempo real.",
    },
    {
      icon: Shield,
      title: "Nivel de confianza",
      description: "Score individual basado en tu historial de pagos.",
    },
    {
      icon: FileJson,
      title: "Exportación PDF/Excel",
      description: "Descarga reportes completos de tus gastos.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full inline-block">
            ⚙️ Funcionalidades
          </span>
          <h2 className="text-4xl font-bold text-foreground mt-6 mb-4">Todo lo que necesitas en un solo lugar</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Herramientas potentes diseñadas para simplificar la gestión de gastos compartidos.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-6 bg-white border border-border hover:shadow-lg hover:border-primary/20 transition-all duration-300 rounded-2xl"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
