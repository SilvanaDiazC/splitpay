"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import MockupCards from "./mockup-cards"

export default function Hero() {
  return (
    <section id="hero" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                  🎯 La solución fintech para grupos
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight text-balance">
                Organiza tus pagos compartidos sin estrés
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed text-balance">
                SplitPay automatiza los gastos grupales, divide pagos e integra Yape y Plin en una sola plataforma.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-primary hover:bg-primary/90 text-white text-base font-semibold py-6 px-8 rounded-full flex items-center gap-2">
                Probar SplitPay
                <ArrowRight size={20} />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-border hover:bg-muted text-foreground text-base font-semibold py-6 px-8 rounded-full bg-transparent"
              >
                Ver demostración
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div>
                <p className="text-sm text-muted-foreground">Usado por</p>
                <p className="font-semibold text-foreground">+50k usuarios</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">En Perú</p>
                <p className="font-semibold text-foreground">100% seguro</p>
              </div>
            </div>
          </div>

          {/* Right Mockup */}
          <div className="hidden lg:flex justify-center">
            <MockupCards />
          </div>
        </div>
      </div>
    </section>
  )
}
