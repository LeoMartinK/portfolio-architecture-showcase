import React from 'react'

export default function Hero() {
  return (
    <section id="hero" className="scroll-mt-20 grid gap-8 md:grid-cols-2 items-center content-visibility-auto">
      <div>
        {/* Etiqueta: Usamos blue-400 para mejor legibilidad */}
        <div className="inline-block mb-3 px-3 py-1 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-blue-400 shadow-sm">
          Asistente Administrativo-Contable · Marketing Digital
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">Leo Galeano</h1>
        
        <p className="mt-4 max-w-xl text-lg text-muted opacity-90 leading-relaxed">
          Combino rigor contable con estrategia digital para potenciar marcas personales y optimizar procesos financieros. 
          Disponible para posiciones full‑time y trabajos freelance.
        </p>
        
        <div className="mt-6 flex flex-wrap gap-3">
          <a 
            href="https://cv-leogaleano.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-5 py-2 rounded-xl border border-white/10 text-muted bg-transparent hover:text-white hover:bg-white/5 hover:border-blue-400/50 hover:shadow-[0_0_15px_rgba(36,193,251,0.25)] hover:-translate-y-0.5 transition-all duration-300 font-medium"
            aria-label="Ver Currículum Vitae de Leo Galeano"
          >
            Visita CV
          </a>
          <a 
            href="https://github.com/LeoMartinK" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-5 py-2 rounded-xl border border-white/10 text-muted bg-transparent hover:text-white hover:bg-white/5 hover:border-blue-400/50 hover:shadow-[0_0_15px_rgba(36,193,251,0.25)] hover:-translate-y-0.5 transition-all duration-300 font-medium"
            aria-label="Visitar perfil de GitHub"
          >
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/leonardogaleano" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-5 py-2 rounded-xl border border-white/10 text-muted bg-transparent hover:text-white hover:bg-white/5 hover:border-blue-400/50 hover:shadow-[0_0_15px_rgba(36,193,251,0.25)] hover:-translate-y-0.5 transition-all duration-300 font-medium"
            aria-label="Visitar perfil de LinkedIn"
          >
            LinkedIn
          </a>
        </div>
        
        {/* LEGIBILIDAD: Cambiamos text-violet-400 a text-blue-400 (Cyan) para que se lea mejor sobre oscuro */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors">
            <span className="text-blue-400 font-semibold block mb-1">Especialidad:</span> Gestión contable y branding
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors">
            <span className="text-blue-400 font-semibold block mb-1">Ubicación:</span> Posadas, Misiones, Argentina
          </div>
        </div>
      </div>
      
      <div className="flex justify-center order-first md:order-none">
        {/* Contenedor con dimensiones relativas, pero la imagen interna ahora tiene dimensiones físicas para el navegador */}
        <div className="relative w-48 h-48 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-2xl p-1 card-glass border-glow-1 overflow-hidden group">
          <div className="absolute inset-0 bg-grad-primary opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <img 
            src="/avatar.jpg" 
            alt="Avatar de Leo Galeano" 
            width="256"
            height="256"
            className="relative z-10 w-full h-full object-cover rounded-xl"
            fetchPriority="high" 
          />
        </div>
      </div>
    </section>
  )
}
