import { useEffect } from "react";
import { Link } from "react-router-dom";

// Componente de Botón Reutilizable (Con soporte para onClick/Analytics)
const LinkCard = ({
  title,
  url,
  icon,
  isPrimary = false,
  isExternal = true,
  onClick, // 👈 Recibimos la función de click
}) => {
  const baseClasses = `
    group relative w-full max-w-md p-4 mb-4 rounded-xl transition-all duration-300
    flex items-center justify-center cursor-pointer
    ${
      isPrimary
        ? "bg-violet-900/10 border border-violet-500/50 hover:bg-violet-900/20 hover:border-violet-400 hover:shadow-[0_0_20px_rgba(87,6,243,0.3)]"
        : "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20"
    }
  `;

  const content = (
    <>
      <div className="flex items-center space-x-3 z-10">
        {icon && <span className="text-xl">{icon}</span>}
        <span
          className={`font-medium ${
            isPrimary
              ? "text-violet-100"
              : "text-gray-300 group-hover:text-white"
          }`}
        >
          {title}
        </span>
      </div>
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/0 via-violet-600/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </>
  );

  if (isExternal) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
        onClick={onClick} // 👈 Activamos el rastreo aquí
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={url} className={baseClasses}>
      {content}
    </Link>
  );
};

const Links = () => {
  useEffect(() => {
    document.title = "Enlaces | Leo Galeano";
    return () => {
      document.title = "Leo Galeano — Asistente Contable & Marketing Digital";
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#040414] text-[#d9d5fc] flex flex-col items-center py-16 px-4 relative overflow-hidden font-sans">
      {/* FONDOS AMBIENTALES */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#5706f3] opacity-10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#24c1fb] opacity-10 blur-[100px] rounded-full pointer-events-none" />

      {/* HEADER */}
      <div className="z-10 flex flex-col items-center mb-10 text-center">
        <div className="p-1 rounded-full bg-gradient-to-br from-[#5706f3] to-[#24c1fb] mb-4 shadow-lg shadow-violet-900/50">
          <img
            src="/avatar.jpg"
            alt="Leo Galeano"
            className="w-24 h-24 rounded-full border-4 border-[#040414] object-cover"
          />
        </div>
        <h1 className="text-2xl font-bold text-white mb-1">Leo Galeano</h1>
        <p className="text-sm text-gray-400 max-w-xs">
          Consultor en Gestión & Estrategia Digital. Ayudo a marcas a escalar.
        </p>
      </div>

      {/* ENLACES PRINCIPALES */}
      <div className="w-full max-w-md flex flex-col items-center z-10 space-y-2">
        <LinkCard
          title="💼 Ver Portfolio Profesional"
          url="/"
          icon="🚀"
          isPrimary={true}
          isExternal={false}
        />
        <LinkCard
          title="💬 Contactar por WhatsApp"
          url="https://wa.me/message/BJ4YCZ4WN4CYE1"
          icon="📱"
          isPrimary={true}
        />
        <LinkCard
          title="🔗 LinkedIn"
          url="https://linkedin.com/in/leonardogaleano"
          icon="👔"
          isPrimary={true}
        />
      </div>

      {/* SEPARADOR */}
      <div className="w-full max-w-xs border-t border-white/10 my-8 relative">
        <span className="absolute left-1/2 top-[-10px] -translate-x-1/2 bg-[#040414] px-3 text-xs text-gray-500 uppercase tracking-widest">
          Recursos & Extras
        </span>
      </div>

      {/* OTROS ENLACES */}
      <div className="w-full max-w-md flex flex-col items-center z-10 space-y-2">
        {/* CV CON TRACKING GA4 */}
        <LinkCard
          title="📥 Ver CV Online"
          url="https://cv-leogaleano.vercel.app/"
          icon="📄"
          onClick={() => {
            if (typeof window.gtag === "function") {
              window.gtag("event", "ver_cv_online", {
                event_category: "Recursos",
                event_label: "Sitio_Externo_CV",
                value: 1,
              });
            }
          }}
        />

        {/* CAFECITO */}
        <LinkCard
          title="Invítame un café"
          url="https://cafecito.app/leogaleano"
          icon="☕"
        />
      </div>

      {/* FOOTER */}
      <footer className="mt-12 text-gray-600 text-xs z-10">
        © 2025 Leo Galeano. All rights reserved.
      </footer>
    </div>
  );
};

export default Links;
