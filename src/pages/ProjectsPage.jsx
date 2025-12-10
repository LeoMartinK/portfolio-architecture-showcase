import React, { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";

export default function ProjectsPage() {
  const location = useLocation();

  useEffect(() => {
    // Solo ejecutamos lógica si hay un HASH (#id).
    // Si no hay hash, dejamos que App.jsx maneje el scroll to top por defecto.
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);

      if (el) {
        // requestAnimationFrame asegura que el scroll ocurra en el siguiente frame de renderizado
        // evitando saltos bruscos.
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, [location.hash]);

  return (
    <div className="space-y-16 pb-12">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Proyectos & Casos de Estudio
        </h1>
        <p className="max-w-2xl text-muted text-lg leading-relaxed">
          Una colección curada de trabajos que demuestran mi capacidad para unir
          estrategia de negocio, marketing digital y desarrollo técnico.
        </p>
      </div>

      {/* SECCIÓN 1: ESTRATEGIA & BRANDING */}
      <div className="space-y-12">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-xl font-semibold text-blue-400 uppercase tracking-wider">
            Estrategia & Branding
          </h2>
          <div className="h-[1px] flex-1 bg-white/10"></div>
        </div>

        {/* PROYECTO 1: HADRY */}
        {/* OPTIMIZACIÓN: 'transform-gpu' fuerza la composición en GPU para suavizar el efecto glass al scrollear */}
        <article
          id="proyecto-hadry"
          className="transform-gpu p-8 rounded-3xl bg-card-1 card-glass border-glow-1 scroll-mt-24"
        >
          <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
            <h3 className="text-2xl font-bold text-white">
              HADRY: Unificación de Marca y Activación Digital
            </h3>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-violet-500/10 text-violet-200 border border-violet-500/20">
              Consultoría Académica
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-6">
              <div>
                <h4 className="font-semibold text-violet-400 mb-2 flex items-center gap-2">
                  🎯 El Desafío
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Identidad digital fragmentada entre dos líneas de moda (Alta
                  Costura y Básicos). Necesidad de unificar la marca y crear una
                  plataforma web funcional con recursos limitados.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                  ✅ El Resultado
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Entrega de Brand Book completo, Customer Journey mapeado,
                  maqueta web y plan de marketing digital (Ads + RRSS) listo
                  para implementar.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="tag text-xs">Branding</span>
                <span className="tag text-xs">Google Ads</span>
                <span className="tag text-xs">FODA</span>
              </div>
            </div>

            <div className="md:col-span-2 bg-white/5 rounded-xl p-6 border border-white/5">
              <h4 className="font-semibold text-blue-400 mb-4 flex items-center gap-2">
                ⚙️ Estrategia y Ejecución
              </h4>
              <ul className="space-y-4 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Diagnóstico:</strong> Análisis FODA, mapeo de
                    competencia y definición de Buyer Personas. Diseño del
                    Customer Journey completo.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Branding:</strong> Creación del Brand Book digital
                    (logo, naming, paleta unificada).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Activación:</strong> Maquetado web para unificar
                    líneas y planificación de campaña Google Ads con objetivos
                    medibles.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </article>

        {/* PROYECTO 2: LINKEDIN */}
        <article
          id="proyecto-linkedin"
          className="transform-gpu p-8 rounded-3xl bg-card-1 card-glass border-glow-1 scroll-mt-24"
        >
          <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
            <h3 className="text-2xl font-bold text-white">
              LinkedIn: Optimización de Marca Personal
            </h3>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
              Proyecto Propio
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-6">
              <div>
                <h4 className="font-semibold text-violet-400 mb-2 flex items-center gap-2">
                  🎯 El Desafío
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Perfil desactualizado que no comunicaba la propuesta de valor
                  dual (Contabilidad + Marketing) y fallaba en los filtros ATS
                  de reclutadores.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                  ✅ El Resultado
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Un perfil cohesivo posicionado como "tarjeta de presentación
                  digital", atrayendo oportunidades laborales y networking
                  cualificado.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="tag text-xs">SEO</span>
                <span className="tag text-xs">Copywriting</span>
                <span className="tag text-xs">ATS</span>
              </div>
            </div>

            <div className="md:col-span-2 bg-white/5 rounded-xl p-6 border border-white/5">
              <h4 className="font-semibold text-blue-400 mb-4 flex items-center gap-2">
                ⚙️ Auto-optimización
              </h4>
              <ul className="space-y-4 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Auditoría SEO:</strong> Investigación de keywords
                    estratégicas (gestión contable, branding).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Copywriting:</strong> Rediseño de titular y extracto
                    ("Acerca de") enfocado en propuesta de valor única.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Estrategia de Contenido:</strong> Plan de 30 días
                    con 3 posts semanales para posicionamiento de autoridad.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>

      {/* SECCIÓN 2: DESARROLLO TÉCNICO */}
      <div className="space-y-12 mt-16">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-xl font-semibold text-blue-400 uppercase tracking-wider">
            Desarrollo Web & Técnico
          </h2>
          <div className="h-[1px] flex-1 bg-white/10"></div>
        </div>

        {/* PROYECTO 3: PORTFOLIO */}
        <article className="transform-gpu p-8 rounded-3xl bg-card-1 card-glass border-glow-1 scroll-mt-24">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
            <h3 className="text-2xl font-bold text-white">
              Portfolio Personal Profesional
            </h3>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-violet-500/10 text-violet-200 border border-violet-500/20">
              Frontend Development
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-6">
              <div>
                <h4 className="font-semibold text-violet-400 mb-2 flex items-center gap-2">
                  ⚡ El Objetivo
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Crear una plataforma centralizada de alto rendimiento para
                  exhibir mi perfil profesional, que funcione como un "Hub"
                  entre mis servicios, blog y experiencia.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                  🚀 Stack Tecnológico
                </h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-1 text-xs rounded bg-white/5 text-white border border-white/10">
                    React 18
                  </span>
                  <span className="px-2 py-1 text-xs rounded bg-white/5 text-white border border-white/10">
                    Vite
                  </span>
                  <span className="px-2 py-1 text-xs rounded bg-white/5 text-white border border-white/10">
                    Tailwind CSS
                  </span>
                  <span className="px-2 py-1 text-xs rounded bg-white/5 text-white border border-white/10">
                    Vercel
                  </span>
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                <a
                  href="https://github.com/LeoMartinK/Portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white hover:text-violet-400 transition-colors flex items-center gap-1"
                >
                  Ver Código <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-2 bg-white/5 rounded-xl p-6 border border-white/5">
              <h4 className="font-semibold text-blue-400 mb-4 flex items-center gap-2">
                🛠️ Soluciones Técnicas
              </h4>
              <ul className="space-y-4 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Arquitectura SPA:</strong> Implementación de
                    navegación fluida sin recargas usando React Router DOM y
                    Lazy Loading.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Sistema de Diseño:</strong> Configuración avanzada
                    de Tailwind CSS con variables personalizadas y estética
                    Glassmorphism.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Performance & SEO:</strong> Optimización de Core Web
                    Vitals, estructura semántica HTML5 y metadata dinámica.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </article>

        {/* PROYECTO 4: CV ONLINE */}
        <article className="transform-gpu p-8 rounded-3xl bg-card-1 card-glass border-glow-1 scroll-mt-24">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
            <h3 className="text-2xl font-bold text-white">
              CV Online Interactivo & Lead Gen
            </h3>
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
              Fullstack Integration
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-6">
              <div>
                <h4 className="font-semibold text-violet-400 mb-2 flex items-center gap-2">
                  ⚡ El Objetivo
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Modernizar el CV tradicional PDF transformándolo en una web
                  interactiva, rápida y capaz de capturar oportunidades
                  laborales directamente.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                  🚀 Stack Tecnológico
                </h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-1 text-xs rounded bg-white/5 text-white border border-white/10">
                    Astro
                  </span>
                  <span className="px-2 py-1 text-xs rounded bg-white/5 text-white border border-white/10">
                    HubSpot API
                  </span>
                  <span className="px-2 py-1 text-xs rounded bg-white/5 text-white border border-white/10">
                    JavaScript
                  </span>
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                <a
                  href="https://cv-leogaleano.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                  Ver Web <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://github.com/LeoMartinK/CV-Online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white hover:text-violet-400 transition-colors flex items-center gap-1"
                >
                  Ver Código <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-2 bg-white/5 rounded-xl p-6 border border-white/5">
              <h4 className="font-semibold text-blue-400 mb-4 flex items-center gap-2">
                🛠️ Soluciones Técnicas
              </h4>
              <ul className="space-y-4 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Rendimiento Extremo:</strong> Uso de arquitectura de
                    Islas (Astro) para enviar 0kb de JavaScript innecesario.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Integración CRM:</strong> Desarrollo de formulario
                    conectado a HubSpot API para gestión automática de
                    contactos.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>
                    <strong>Diseño Responsive:</strong> Maquetación mobile-first
                    optimizada para lectura rápida por reclutadores.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>

      {/* NUEVO: NAVEGACIÓN DE RETORNO (Footer de Proyectos) */}
      <div className="border-t border-white/5 pt-12 mt-8">
        <Link
          to="/"
          className="group block p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-violet-500/30 transition-all duration-300 text-center relative overflow-hidden"
        >
          {/* Efecto de luz de fondo violeta */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative z-10">
            <span className="text-sm text-muted/60 uppercase tracking-wider font-medium mb-2 block">
              Navegación
            </span>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              Volver al Portfolio Principal
            </h3>
            <p className="text-muted max-w-lg mx-auto mb-6 text-sm">
              Explora mis servicios, experiencia profesional y blog.
            </p>

            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bg-base border border-white/10 text-white font-medium group-hover:border-violet-500/50 transition-all">
              <svg
                className="w-4 h-4 transform rotate-180 group-hover:-translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
              Regresar al Inicio
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
