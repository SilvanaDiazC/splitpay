"use client"

import { Shield, Lock, FileText } from "lucide-react"

export default function Security() {
  const features = [
    {
      icon: Lock,
      title: "Cifrado de datos",
      description: "Todos tus datos están cifrados con estándares de seguridad bancaria.",
    },
    {
      icon: Shield,
      title: "Cumplimiento legal",
      description: "Cumplimos con la Ley 29733 de Protección de Datos Personales en Perú.",
    },
    {
      icon: FileText,
      title: "Privacidad financiera",
      description: "Tu información financiera es privada y nunca compartida sin consentimiento.",
    },
  ]

  return (
    <section id="security" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-accent bg-accent/20 px-4 py-2 rounded-full inline-block">
            🔒 Seguridad
          </span>
          <h2 className="text-4xl font-bold text-foreground mt-6 mb-4">Tu información siempre segura</h2>
          <p className="text-lg text-muted-foreground">
            La seguridad es nuestra prioridad número uno. Todos los datos están protegidos con tecnología de nivel
            empresarial.
          </p>
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-border hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={24} className="text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
