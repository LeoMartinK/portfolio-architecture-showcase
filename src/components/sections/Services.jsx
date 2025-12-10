import React from 'react'

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 mt-16">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-white">Servicios Profesionales</h2>
        <p className="mt-2 max-w-prose text-muted">
          Soluciones integrales que conectan el orden financiero con el crecimiento digital.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        
        {/* SERVICIO 1: GESTIÓN (Base Contable) */}
        <article className="group p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-violet-900/10 transition-all">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-grad-royal flex items-center justify-center text-2xl shadow-lg shadow-violet-900/20 group-hover:scale-110 transition-transform">
              📊
            </div>
            <div>
              <h3 className="font-bold text-lg text-white leading-tight">Soporte Administrativo & Control</h3>
            </div>
          </div>
          
          <p className="text-sm text-muted mb-4 leading-relaxed">
            Organización y optimización de flujos financieros para Pymes y emprendedores. Transformo datos en decisiones.
          </p>

          <ul className="space-y-2 text-sm text-muted">
            <li className="flex gap-2 items-start">
              <span className="text-violet-400 mt-1">›</span>
              <span>Conciliaciones bancarias y gestión de caja.</span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-violet-400 mt-1">›</span>
              <span>Reportes de KPIs y control de facturación.</span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-violet-400 mt-1">›</span>
              <span>Estandarización de procesos operativos.</span>
            </li>
          </ul>

          <div className="mt-5 flex gap-2 flex-wrap">
            <span className="px-2 py-1 text-xs rounded bg-white/5 text-violet-200 border border-white/10">Excel Avanzado</span>
            <span className="px-2 py-1 text-xs rounded bg-white/5 text-violet-200 border border-white/10">Auditoría</span>
          </div>
        </article>

        {/* SERVICIO 2: MARKETING (Branding/LinkedIn) */}
        <article className="group p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-blue-900/10 transition-all">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-grad-primary flex items-center justify-center text-2xl shadow-lg shadow-blue-900/20 group-hover:scale-110 transition-transform">
              🚀
            </div>
            <div>
              <h3 className="font-bold text-lg text-white leading-tight">Branding & Estrategia Digital</h3>
            </div>
          </div>

          <p className="text-sm text-muted mb-4 leading-relaxed">
            Posicionamiento de marca personal y corporativa. Estrategias diseñadas para destacar en el ecosistema digital.
          </p>

          <ul className="space-y-2 text-sm text-muted">
            <li className="flex gap-2 items-start">
              <span className="text-blue-400 mt-1">›</span>
              <span>Optimización de perfil LinkedIn (SEO/ATS).</span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-blue-400 mt-1">›</span>
              <span>Estrategia de contenidos y Copywriting.</span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-blue-400 mt-1">›</span>
              <span>Identidad visual y diseño gráfico (Canva).</span>
            </li>
          </ul>

          <div className="mt-5 flex gap-2 flex-wrap">
            <span className="px-2 py-1 text-xs rounded bg-white/5 text-blue-200 border border-white/10">Personal Branding</span>
            <span className="px-2 py-1 text-xs rounded bg-white/5 text-blue-200 border border-white/10">LinkedIn Top Voice</span>
          </div>
        </article>

        {/* SERVICIO 3: TECH (Web/Automation) - NUEVO */}
        <article className="group p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-green-900/10 transition-all">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-grad-deep flex items-center justify-center text-2xl shadow-lg shadow-blue-900/20 group-hover:scale-110 transition-transform">
              💻
            </div>
            <div>
              <h3 className="font-bold text-lg text-white leading-tight">Presencia Web & Automatización</h3>
            </div>
          </div>

          <p className="text-sm text-muted mb-4 leading-relaxed">
            Desarrollo de activos digitales modernos y automatización de procesos para captación de clientes.
          </p>

          <ul className="space-y-2 text-sm text-muted">
            <li className="flex gap-2 items-start">
              <span className="text-green-400 mt-1">›</span>
              <span>Diseño de Portfolios y Landing Pages.</span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-green-400 mt-1">›</span>
              <span>CVs Interactivos (Web-based).</span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="text-green-400 mt-1">›</span>
              <span>Integración CRM (HubSpot) y automatización.</span>
            </li>
          </ul>

          <div className="mt-5 flex gap-2 flex-wrap">
            <span className="px-2 py-1 text-xs rounded bg-white/5 text-green-200 border border-white/10">React / Astro</span>
            <span className="px-2 py-1 text-xs rounded bg-white/5 text-green-200 border border-white/10">HubSpot API</span>
          </div>
        </article>

      </div>
    </section>
  )
}
