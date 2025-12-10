import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectsPreview() {
  return (
    <section id="projects" className="scroll-mt-20 mt-16">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-white">Proyectos Destacados</h2>
          <p className="mt-2 text-muted max-w-prose">
            Fusión de estrategia de negocio y creatividad digital.
          </p>
        </div>
        {/* CORRECCIÓN DE TEXTO: Unificado a "Ver todos los proyectos" */}
        <Link 
          to="/all-projects" 
          className="hidden md:inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors group"
        >
          Ver todos los proyectos
          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* HADRY */}
        <article className="group relative p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-violet-900/10 transition-all flex flex-col h-full">
          <div className="mb-4">
            {/* Color corregido a violet-200 para legibilidad */}
            <span className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold rounded bg-violet-500/10 text-violet-200 border border-violet-500/20">
              Consultoría Estratégica
            </span>
          </div>
          
          <h3 className="text-lg font-bold text-white mb-3 group-hover:text-violet-400 transition-colors">
            HADRY: Unificación de Marca
          </h3>
          
          <p className="text-sm text-muted leading-relaxed mb-6 flex-grow">
            Consultoría integral para unificar la identidad digital de una marca de moda. Se realizó un <strong>diagnóstico estratégico</strong>, diseño de <strong>Brand Book</strong> y planificación de campañas en <strong>Google Ads</strong>, optimizando recursos limitados.
          </p>
          
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="tag text-xs text-white/70">Branding</span>
            <span className="tag text-xs text-white/70">Estrategia</span>
            <span className="tag text-xs text-white/70">UX/UI</span>
          </div>
        </article>

        {/* LINKEDIN */}
        <article className="group relative p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-blue-900/10 transition-all flex flex-col h-full">
          <div className="mb-4">
            <span className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
              Personal Branding
            </span>
          </div>
          
          <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
            LinkedIn Optimization
          </h3>
          
          <p className="text-sm text-muted leading-relaxed mb-6 flex-grow">
            Auditoría y reingeniería de perfil profesional con enfoque <strong>ATS-friendly</strong>. Implementación de estrategia de <strong>Copywriting</strong> y plan de contenidos para posicionar la propuesta de valor dual (Contable + Marketing).
          </p>
          
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="tag text-xs text-white/70">SEO</span>
            <span className="tag text-xs text-white/70">Copywriting</span>
            <span className="tag text-xs text-white/70">Growth</span>
          </div>
        </article>
      </div>

      {/* Botón móvil consistente */}
      <div className="mt-6 text-center md:hidden">
        <Link to="/all-projects" className="text-sm text-blue-400 font-medium">Ver todos los proyectos →</Link>
      </div>
    </section>
  )
}
