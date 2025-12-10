import React from 'react'

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 mt-16">
      <h2 className="text-2xl font-semibold text-white">Sobre mí</h2>
      <p className="mt-2 max-w-prose text-muted">
        Más allá de las herramientas, aporto una metodología que une el orden administrativo con la creatividad digital.
      </p>
      
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {/* Card 1: El Valor Híbrido */}
        <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-violet-900/10 transition-all">
          <h3 className="font-bold text-white mb-3 flex items-center gap-2">
            <span className="text-xl">🚀</span> Mi Propósito
          </h3>
          <p className="text-sm leading-relaxed text-muted">
            Ayudo a profesionales y negocios a transformar el caos en claridad. Fusiono la <strong>disciplina financiera</strong> con estrategias de <strong>Marketing Digital</strong> para crear ecosistemas profesionales que no solo funcionan, sino que destacan y venden.
          </p>
        </div>

        {/* Card 2: La Ejecución */}
        <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-blue-900/10 transition-all">
          <h3 className="font-bold text-white mb-3 flex items-center gap-2">
            <span className="text-xl">💡</span> Mi Enfoque
          </h3>
          <p className="text-sm leading-relaxed text-muted">
            No creo en soluciones de molde. Analizo datos, optimizo procesos y diseño narrativas auténticas. Cada proyecto es una oportunidad para generar <strong>resultados medibles</strong> y construir una <strong>marca personal</strong> sólida y sostenible.
          </p>
        </div>
      </div>
    </section>
  )
}
