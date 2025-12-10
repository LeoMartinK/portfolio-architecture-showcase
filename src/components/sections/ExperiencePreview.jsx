import React from 'react'
import { Link } from 'react-router-dom'

export default function ExperiencePreview() {
  return (
    <section id="experience" className="scroll-mt-20 mt-16 mb-16">
      <div className="p-1 rounded-2xl bg-gradient-to-r from-white/5 to-transparent">
        <div className="p-6 sm:p-8 rounded-xl bg-card-1 border border-white/5 relative overflow-hidden">
          {/* Decoración de fondo sutil */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-white">Experiencia Actual</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded-full bg-green-500/10 text-green-400 border border-green-500/20 animate-pulse">
                  Activo
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-blue-400 mb-2">Consultor Independiente (Freelance)</h3>
              
              <p className="text-muted text-sm mb-4 max-w-xl leading-relaxed">
                Ofrezco soluciones de <strong>Gestión Administrativa</strong> y <strong>Estrategia Digital</strong> para Pymes y profesionales. Optimizo procesos contables y potencio marcas personales.
              </p>
              
              {/* Mini Hito o Dato */}
              <div className="inline-flex items-center gap-2 text-xs text-muted/80 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                <span>📍 Remoto Global</span>
                <span className="w-1 h-1 rounded-full bg-white/20"></span>
                <span>2023 — Presente</span>
              </div>
            </div>

            <div className="shrink-0 flex flex-col gap-3 sm:items-end">
              <Link 
                to="/all-experience" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/30 text-white text-sm font-medium transition-all duration-300 group"
              >
                Ver historial completo
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <span className="text-xs text-muted/50 pr-1">Incluye trayectoria en voluntariado (11 años)</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
