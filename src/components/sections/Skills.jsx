import React from 'react'

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 mt-16">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-white">Habilidades & Competencias</h2>
        <p className="mt-2 max-w-prose text-muted">
          Un perfil híbrido que combina la precisión de la gestión administrativa con la creatividad del marketing digital y el desarrollo web.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* COLUMNA IZQUIERDA: COMPETENCIAS TÉCNICAS (HARD) */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-blue-400">Competencias Técnicas</h3>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">Hard Skills</span>
          </div>

          {/* Card: Gestión y Contabilidad */}
          <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-blue-900/10 transition-all">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span>📊</span> Gestión y Contabilidad
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="flex gap-2">
                <span className="text-blue-400">›</span>
                <span>Gestión administrativa integral y conciliaciones bancarias.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">›</span>
                <span>Control de cuentas por pagar/cobrar y facturación.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">›</span>
                <span>Atención al cliente y resolución de incidencias.</span>
              </li>
            </ul>
          </div>

          {/* Card: Marketing Digital */}
          <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-violet-900/10 transition-all">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span>🚀</span> Marketing Digital
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="flex gap-2">
                <span className="text-violet-400">›</span>
                <span>Estrategia de Contenidos y Branding Personal.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-violet-400">›</span>
                <span>Optimización de perfiles (LinkedIn SEO) y Copywriting ATS.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-violet-400">›</span>
                <span>Gestión de campañas (Google Ads) y Diseño UX Básico.</span>
              </li>
            </ul>
          </div>

          {/* Card: Stack Tecnológico */}
          <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1 transition-all">
            <h4 className="text-lg font-bold text-white mb-4">🛠️ Stack de Herramientas</h4>
            
            <div className="mb-4">
              <p className="text-xs text-blue-400 font-bold uppercase tracking-wider mb-2">Gestión & Diseño</p>
              <div className="flex flex-wrap gap-2">
                {['Excel Avanzado','HubSpot','Notion','Canva'].map(t => (
                  <span key={t} className="px-2 py-1 text-xs rounded bg-white/5 text-muted border border-white/10">{t}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-violet-400 font-bold uppercase tracking-wider mb-2">Desarrollo Web</p>
              <div className="flex flex-wrap gap-2">
                {['React','Astro','Tailwind CSS','Vite'].map(t => (
                  <span key={t} className="px-2 py-1 text-xs rounded bg-white/5 text-muted border border-white/10">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: HABILIDADES BLANDAS (SOFT) */}
        <div className="space-y-6">
           <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-violet-400">Habilidades Blandas</h3>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold bg-violet-500/10 text-violet-400 border border-violet-500/20">Soft Skills</span>
          </div>

          <div className="space-y-4">
            {/* Soft Skill 1 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-colors">
              <h4 className="font-bold text-white mb-1">Organización y Gestión</h4>
              <p className="text-sm text-muted leading-relaxed">
                Capacidad para priorizar tareas y gestionar tiempos eficientemente utilizando metodologías ágiles y herramientas como Trello/Notion.
              </p>
            </div>

            {/* Soft Skill 2 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-colors">
              <h4 className="font-bold text-white mb-1">Resolución Proactiva</h4>
              <p className="text-sm text-muted leading-relaxed">
                Enfoque analítico para anticipar problemas administrativos y ofrecer soluciones prácticas antes de que escalen.
              </p>
            </div>

            {/* Soft Skill 3 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-colors">
              <h4 className="font-bold text-white mb-1">Comunicación Interpersonal</h4>
              <p className="text-sm text-muted leading-relaxed">
                Habilidad para transmitir ideas complejas (datos contables o estrategias digitales) de forma clara a clientes y equipos.
              </p>
            </div>

            {/* Soft Skill 4 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-colors">
              <h4 className="font-bold text-white mb-1">Adaptabilidad y Aprendizaje</h4>
              <p className="text-sm text-muted leading-relaxed">
                Facilidad para adoptar nuevas tecnologías (como pasar de Excel a React) y ajustarse a entornos de trabajo dinámicos.
              </p>
            </div>
          </div>

          {/* IDIOMAS */}
          <div className="p-6 rounded-2xl bg-card-1 border border-white/5 mt-8">
             <h4 className="text-lg font-bold text-white mb-3">🌍 Idiomas</h4>
             <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-400"></span>
                  <span className="text-sm text-muted">Español (Nativo)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-yellow-400"></span>
                  <span className="text-sm text-muted">Inglés (Intermedio B1/B2)</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  )
}
