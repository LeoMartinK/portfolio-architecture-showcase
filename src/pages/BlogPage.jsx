import React from "react";
import { Link } from "react-router-dom";
import { articlesIndex } from "../content/articles-loader.js";

export default function BlogPage() {
  // Se eliminó useEffect (redundante con App.jsx)

  const sortedArticles = articlesIndex;

  return (
    <div className="py-10 sm:py-12 space-y-16">
      {/* HEADER */}
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Blog & Artículos
        </h1>
        <p className="max-w-2xl text-muted text-lg leading-relaxed">
          Reflexiones sobre gestión contable, estrategias de marketing digital y
          optimización profesional.
        </p>
      </div>

      {/* GRID DE ARTÍCULOS */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedArticles.map((article) => (
          <Link
            key={article.id}
            to={`/blog/${article.slug}`}
            className="group flex flex-col"
          >
            {/* OPTIMIZACIÓN: 'transform-gpu' para suavizar el renderizado de múltiples tarjetas glass */}
            <article className="transform-gpu flex-1 p-6 rounded-3xl bg-card-1 card-glass border-glow-1 transition-all duration-300 hover:shadow-lg hover:shadow-violet-900/10 hover:-translate-y-1 flex flex-col">
              {/* Categoría y Fecha */}
              <div className="flex items-center justify-between text-xs mb-4">
                <span className="px-2 py-1 rounded font-medium bg-violet-500/10 text-violet-200 border border-violet-500/20">
                  {article.categoria}
                </span>
                <span className="text-muted/60 font-medium">
                  {article.fecha}
                </span>
              </div>

              {/* Título */}
              <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-violet-400 transition-colors">
                {article.titulo}
              </h2>

              {/* Resumen */}
              <p className="text-sm text-muted mb-6 line-clamp-3 flex-grow leading-relaxed">
                {article.resumen}
              </p>

              {/* Footer Card */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                <div className="flex items-center gap-1 text-xs text-muted/60">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {article.tiempoLectura}
                </div>

                <span className="text-sm font-medium text-blue-400 group-hover:text-blue-300 flex items-center gap-1 transition-colors">
                  Leer artículo
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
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
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {/* MENSAJE SI NO HAY ARTÍCULOS */}
      {sortedArticles.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-white/10 rounded-3xl bg-white/5">
          <div className="text-4xl mb-4">📝</div>
          <h3 className="text-xl font-bold text-white mb-2">Próximamente</h3>
          <p className="text-muted">
            Aún no hay artículos publicados en esta sección.
          </p>
        </div>
      )}

      {/* NUEVO: NAVEGACIÓN DE RETORNO (Footer del Blog) */}
      <div className="border-t border-white/5 pt-12">
        <Link
          to="/"
          className="group block p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-violet-500/30 transition-all duration-300 text-center relative overflow-hidden"
        >
          {/* Efecto de luz de fondo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative z-10">
            <span className="text-sm text-muted/60 uppercase tracking-wider font-medium mb-2 block">
              Navegación
            </span>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              Volver al Portfolio Principal
            </h3>
            <p className="text-muted max-w-lg mx-auto mb-6 text-sm">
              Explora mis proyectos destacados, experiencia profesional y
              servicios.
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
