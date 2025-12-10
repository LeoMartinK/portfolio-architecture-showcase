import React, { useState, useEffect } from "react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Aparece después de scrollear 500px
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    // Limpieza del evento
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Volver arriba"
      className={`
        fixed bottom-8 right-8 z-50 
        p-3 rounded-full 
        bg-[#040414]/80 backdrop-blur-md 
        border border-white/10 
        shadow-lg shadow-black/50
        transition-all duration-500 ease-in-out transform
        group
        ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        }
        hover:border-violet-500/50 hover:shadow-violet-500/20 hover:-translate-y-1
      `}
    >
      {/* Icono de Flecha hacia arriba */}
      <svg
        className="w-6 h-6 text-muted transition-colors duration-300 group-hover:text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        />
      </svg>

      {/* Efecto de brillo interno sutil */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </button>
  );
};

export default ScrollToTop;
