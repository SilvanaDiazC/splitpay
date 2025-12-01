"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useState } from "react"

export default function CTA() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Email:", email)
    setEmail("")
  }

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
          Empieza a organizar tus pagos mejor
        </h2>
        <p className="text-lg text-muted-foreground mb-10">
          Únete a miles de usuarios que ya usan SplitPay para simplificar sus gastos compartidos.
        </p>

        {/* Email Signup */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-6 py-3 rounded-full border border-border bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-full flex items-center justify-center gap-2">
            Unirse
            <ArrowRight size={18} />
          </Button>
        </form>

        {/* Secondary CTA */}
        <Button variant="ghost" className="text-primary font-semibold hover:bg-primary/10">
          Obtener acceso temprano →
        </Button>
      </div>
    </section>
  )
}
