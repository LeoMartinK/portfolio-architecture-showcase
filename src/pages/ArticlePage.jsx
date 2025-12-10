import React, { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { articlesIndex, loadArticle } from "../content/articles-loader.js";
import Loader from "../components/Loader.jsx";

export default function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Eliminado window.scrollTo(0, 0) para evitar conflicto con App.jsx

    const meta = articlesIndex.find((a) => a.slug === slug);
    if (!meta) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    loadArticle(meta.id)
      .then((data) => {
        setArticle(data);
        setLoading(false);
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="w-full max-w-lg flex justify-center">
          <Loader />
        </div>
      </div>
    );
  }

  if (notFound) {
    return <Navigate to="/blog" replace />;
  }

  if (!article) return null;

  return (
    <div className="py-10 sm:py-12">
      {/* BOTÓN VOLVER */}
      <div className="mb-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors group"
        >
          <svg
            className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Volver al blog
        </Link>
      </div>

      {/* CONTENEDOR PRINCIPAL */}
      <article className="max-w-3xl mx-auto">
        {/* HEADER DEL ARTÍCULO */}
        <header className="mb-10 text-center">
          <div className="flex flex-wrap justify-center items-center gap-3 text-sm text-muted mb-6">
            <span className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-200 border border-violet-500/20 font-medium">
              {article.categoria}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20"></span>
            <time>{article.fecha}</time>
            <span className="w-1 h-1 rounded-full bg-white/20"></span>
            <span>{article.tiempoLectura} de lectura</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            {article.titulo}
          </h1>

          <p className="text-xl text-muted leading-relaxed max-w-2xl mx-auto">
            {article.resumen}
          </p>
        </header>

        {/* Separador */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

        {/* Cuerpo del Artículo - CONTRASTE MEJORADO */}
        <div
          className="article-content text-gray-300 text-lg leading-relaxed space-y-6
            [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-blue-400 [&_h2]:mt-12 [&_h2]:mb-4
            [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-violet-200 [&_h3]:mt-8 [&_h3]:mb-3
            [&_p]:mb-6 [&_p]:leading-8
            [&_strong]:text-white [&_strong]:font-semibold
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2
            [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2
            [&_li]:marker:text-violet-500
            [&_a]:text-blue-400 [&_a]:underline [&_a]:decoration-blue-500/30 [&_a]:underline-offset-4 [&_a]:transition-colors hover:[&_a]:text-blue-300 hover:[&_a]:decoration-blue-400
            [&_blockquote]:border-l-4 [&_blockquote]:border-violet-500 [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-white/90 [&_blockquote]:bg-white/5 [&_blockquote]:p-4 [&_blockquote]:rounded-r-lg [&_blockquote]:my-8
            [&_code]:bg-white/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-violet-200 [&_code]:font-mono [&_code]:text-sm
            [&_pre]:bg-[#0d1117] [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-white/10 [&_pre]:my-8
            [&_img]:rounded-2xl [&_img]:shadow-2xl [&_img]:my-10 [&_img]:w-full
          "
          dangerouslySetInnerHTML={{ __html: article.contenido }}
        />

        {/* SECCIÓN DE TAGS */}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-12 mb-8 pt-8 border-t border-white/5">
            <h3 className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">
              Temas Relacionados:
            </h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 text-blue-300 hover:border-blue-400/50 hover:bg-white/10 transition-all cursor-default select-none"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER DE NAVEGACIÓN INTEGRADO */}
        <div className="mt-16">
          <Link
            to="/blog"
            className="block group p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-violet-500/30 transition-all duration-300 text-center"
          >
            <span className="text-sm text-muted/60 uppercase tracking-wider font-medium mb-2 block">
              Siguiente paso
            </span>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              Explorar más artículos del Blog
            </h3>
            <div className="inline-flex items-center gap-2 text-blue-400 font-medium mt-2 group-hover:translate-x-1 transition-transform">
              Ver librería completa
              <svg
                className="w-4 h-4"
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
            </div>
          </Link>
        </div>
      </article>
    </div>
  );
}
