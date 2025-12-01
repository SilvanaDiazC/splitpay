export default function Problem() {
  const problems = [
    "Dificultad para saber quién debe cuánto",
    "Chats desordenados y pagos perdidos",
    "Nada centraliza gastos grupales",
  ]

  return (
    <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full inline-block">
            El problema hoy
          </span>
          <h2 className="text-4xl font-bold text-foreground mt-6 mb-4">
            Cuando los gastos son compartidos, todo se complica
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Las personas usan múltiples apps (WhatsApp, Excel, Yape, Plin) para gestionar gastos en grupo, lo que genera
            confusión, errores y mucho estrés.
          </p>
        </div>

        {/* Problem List */}
        <div className="space-y-4 mt-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-border hover:shadow-md transition-shadow"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary font-bold text-sm">!</span>
              </div>
              <p className="text-lg text-foreground font-medium">{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
