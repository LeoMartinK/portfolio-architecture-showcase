import React from "react";
import { Link } from "react-router-dom";

export default function ExperiencePage() {
  // Se eliminó el useEffect de scroll porque App.jsx ya lo maneja globalmente.
  // Esto evita conflictos y "saltos" dobles al cargar la página.

  return (
    <div className="space-y-16 pb-12">
      {/* Header de la Sección */}
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Experiencia Profesional
        </h1>
        <p className="max-w-2xl text-muted text-lg leading-relaxed">
          Una trayectoria evolutiva que comenzó con la gestión operativa sólida
          y se transformó en consultoría estratégica digital e independiente.
        </p>
      </div>

      {/* Timeline Vertical */}
      <div className="relative space-y-16 border-l-2 border-white/5 ml-3 md:ml-6 pl-8 md:pl-12 py-2">
        {/* ROL 1: FREELANCE (ACTUAL) */}
        {/* OPTIMIZACIÓN: 'transform-gpu' para suavizar el renderizado del glassmorphism */}
        <article className="relative group transform-gpu">
          <div className="absolute -left-[41px] md:-left-[59px] top-0 h-5 w-5 rounded-full border-4 border-bg-base bg-blue-400 shadow-[0_0_15px_rgba(36,193,251,0.6)] animate-pulse"></div>

          <div className="p-8 rounded-3xl bg-card-1 card-glass border-glow-1 hover:shadow-lg hover:shadow-blue-900/10 transition-all">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Consultor Independiente
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-blue-400 font-medium">
                    Freelance & Marketing Digital
                  </span>
                  <span className="text-muted/40">•</span>
                  <span className="text-sm text-muted">Remoto Global</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xl font-bold text-white">
                  2023 – Actual
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 mt-2">
                  Consultoría & Servicios
                </span>
              </div>
            </div>

            <p className="text-muted mb-8 leading-relaxed">
              Ofrezco soluciones integrales para Pymes y emprendedores,
              unificando la optimización de procesos administrativos con
              estrategias de crecimiento digital.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-blue-400">📊</span> Gestión
                  Administrativa
                </h3>
                <ul className="space-y-3 text-sm text-muted">
                  <li className="flex gap-2">
                    <span className="text-blue-400 mt-1">›</span>
                    <span>
                      Optimización de flujos de trabajo contables y facturación.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-400 mt-1">›</span>
                    <span>
                      Auditoría de procesos para reducción de costos operativos.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-violet-400">🚀</span> Estrategia Digital
                </h3>
                <ul className="space-y-3 text-sm text-muted">
                  <li className="flex gap-2">
                    <span className="text-violet-400 mt-1">›</span>
                    <span>
                      Desarrollo de Branding Personal y Estrategia de
                      Contenidos.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-violet-400 mt-1">›</span>
                    <span>
                      SEO Local y diseño de identidad visual (Web/RRSS).
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
              <p className="text-sm text-muted italic">
                💡 ¿Quieres ver resultados prácticos? Revisa mi{" "}
                <Link
                  to="/all-projects"
                  className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                >
                  Sección de Proyectos
                </Link>
                .
              </p>
            </div>
          </div>
        </article>

        {/* ROL 2: MI CASITA (PASADO) */}
        {/* OPTIMIZACIÓN: 'transform-gpu' añadido */}
        <article className="relative group transform-gpu">
          <div className="absolute -left-[41px] md:-left-[59px] top-0 h-5 w-5 rounded-full border-4 border-bg-base bg-violet-500/50"></div>

          <div className="p-8 rounded-3xl bg-card-1 border border-white/5 hover:border-violet-500/30 transition-all opacity-90 hover:opacity-100">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Asistente de Gestión Administrativa
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-violet-400 font-medium">
                    Asociación de Jubilados "Mi Casita"
                  </span>
                  <span className="text-muted/40">•</span>
                  <span className="text-sm text-muted">
                    [LOCATION_PLACEHOLDER]
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xl font-bold text-white">
                  2010 – 2021
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-muted border border-white/10 mt-2">
                  Voluntariado (11 Años)
                </span>
              </div>
            </div>

            <p className="text-muted mb-8 leading-relaxed">
              Soporte integral a la comisión directiva y gestión operativa,
              garantizando la transparencia y el bienestar de los socios durante
              más de una década.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="font-semibold text-white mb-3">
                  📂 Contabilidad Básica
                </h3>
                <ul className="space-y-2 text-sm text-muted">
                  <li>• Supervisión de cuentas por pagar/cobrar.</li>
                  <li>• Seguimiento detallado de gastos operativos.</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="font-semibold text-white mb-3">
                  🤝 Soporte Ejecutivo
                </h3>
                <ul className="space-y-2 text-sm text-muted">
                  <li>• Coordinación logística de reuniones y eventos.</li>
                  <li>
                    • Resolución de consultas para satisfacción del socio.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* NUEVO: NAVEGACIÓN DE RETORNO (Footer de Experiencia) */}
      <div className="border-t border-white/5 pt-12 mt-8">
        <Link
          to="/"
          className="group block p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 text-center relative overflow-hidden"
        >
          {/* Efecto de luz de fondo azulado */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative z-10">
            <span className="text-sm text-muted/60 uppercase tracking-wider font-medium mb-2 block">
              Navegación
            </span>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              Volver al Portfolio Principal
            </h3>
            <p className="text-muted max-w-lg mx-auto mb-6 text-sm">
              Explora mis proyectos destacados, blog y servicios profesionales.
            </p>

            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bg-base border border-white/10 text-white font-medium group-hover:border-blue-500/50 transition-all">
              {/* Icono Flecha Izquierda */}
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
