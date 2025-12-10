import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { articlesIndex } from '../../content/articles-loader.js'

export default function BlogPreview() {
  // OPTIMIZACIÓN: Memoizamos el slice para que no se recalcule si el componente se repinta por culpa de un padre.
  // Aunque articlesIndex es estático, esto protege contra re-renders innecesarios.
  const latestArticles = useMemo(() => articlesIndex.slice(0, 2), [])

  return (
    <section id="blog-preview" className="scroll-mt-20 mt-16 mb-20 content-visibility-auto">
      {/* Header de la Sección */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-white">Últimos Artículos</h2>
          <p className="mt-2 text-muted max-w-prose text-base">
            Reflexiones y estrategias sobre gestión, LinkedIn y mundo digital.
          </p>
        </div>
        {/* Enlace de escritorio optimizado (aria-label para accesibilidad) */}
        <Link 
          to="/blog" 
          className="hidden md:inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors group p-2 -mr-2"
          aria-label="Ver todos los artículos del blog"
        >
          Ver todos los artículos
          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      {/* GRID DE 2 COLUMNAS */}
      <div className="grid gap-6 md:grid-cols-2">
        {latestArticles.map((article) => (
          <Link 
            key={article.id} 
            to={`/blog/${article.slug}`}
            className="group flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-2xl"
          >
            {/* OPTIMIZACIÓN CSS: 'will-change-transform' ayuda al navegador a anticipar la animación hover */}
            <article className="flex-1 p-6 rounded-2xl bg-card-1 border border-white/10 transition-all duration-300 hover:border-violet-500/30 hover:bg-card-hover hover:-translate-y-1 flex flex-col will-change-transform">
              
              <div className="flex items-center justify-between text-xs mb-4">
                <span className="px-2 py-1 rounded font-medium bg-violet-500/10 text-violet-200 border border-violet-500/20">
                  {article.categoria}
                </span>
                <span className="text-muted/60">{article.fecha}</span>
              </div>

              <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-violet-400 transition-colors">
                {article.titulo}
              </h3>

              <p className="text-sm text-muted mb-4 line-clamp-3 flex-grow leading-relaxed opacity-90">
                {article.resumen}
              </p>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                <span className="text-xs text-muted/50">{article.tiempoLectura}</span>
                
                <span className="flex items-center gap-2 text-xs text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                  Leer artículo
                  <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {/* Botón móvil */}
      <div className="mt-8 text-center md:hidden">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-white bg-white/5 hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300 font-medium w-full justify-center"
        >
          Ver todos los artículos
        </Link>
      </div>
    </section>
  )
}
