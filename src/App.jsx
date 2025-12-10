import React, { useState, useEffect, lazy, Suspense } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom"; // React Router para navegación
import "./index.css"; // Estilos Globales
import Loader from "./components/Loader.jsx"; // Componente de Carga
import { isLikelyEEA } from "./utils/region.js"; // Utilidad para detección de región
import Links from "./pages/Links"; // <--- IMPORTACIÓN DE LINKS

// 👇 1. IMPORT NECESARIO PARA SPEED INSIGHTS
import { SpeedInsights } from "@vercel/speed-insights/react";

// --- Importación ESTATICA para la Home ---
import HomePage from "./pages/HomePage.jsx";

// Importamos el nuevo componente ScrollToTop y la Página de Privacidad
import ScrollToTop from "./components/ScrollToTop.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";

// El resto se mantiene Lazy
const ProjectsPage = lazy(() => import("./pages/ProjectsPage.jsx"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage.jsx"));
const BlogPage = lazy(() => import("./pages/BlogPage.jsx"));
const ArticlePage = lazy(() => import("./pages/ArticlePage.jsx"));
const ConsentBanner = lazy(() => import("./components/ConsentBanner.jsx"));

//Loader a pantalla completa
const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-full max-w-lg flex justify-center">
      <Loader />
    </div>
  </div>
);

const NavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="group relative px-1 py-1 text-muted/90 hover:text-blue-400 transition-colors duration-300 text-sm font-medium"
  >
    {children}
    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-grad-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left shadow-[0_0_8px_rgba(87,6,243,0.5)]"></span>
  </Link>
);

export default function App() {
  const [open, setOpen] = useState(false);
  const [showLocalConsent, setShowLocalConsent] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // 🔍 LÓGICA: Detectar si estamos en /links
  const isLinksPage = location.pathname === "/links";

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // --- LÓGICA DE SCROLL RESTAURADA ---
  useEffect(() => {
    const currentPath = location.pathname.replace("/", "");
    const homeSections = [
      "about",
      "services",
      "skills",
      "contact",
      "projects",
      "experience",
    ];

    if (homeSections.includes(currentPath) || location.state?.scrollTo) {
      const targetId = location.state?.scrollTo || currentPath;
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else if (location.pathname === "/") {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.state]);

  // Manejo de tecla Escape
  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  // Consentimiento diferido
  useEffect(() => {
    const timer = setTimeout(() => setShowLocalConsent(!isLikelyEEA()), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    setOpen(false);
    navigate("/", { state: { scrollTo: sectionId } });
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setOpen(false);
    navigate("/", { state: { scrollTo: "hero" } });
  };

  return (
    <div className="min-h-screen bg-bg-base text-muted antialiased font-sans selection:bg-violet-500/30 relative">
      {/* 🚀 CONDICIONAL: Solo mostramos Header si NO estamos en /links */}
      {!isLinksPage && (
        <header className="sticky top-0 z-40 border-b border-white/5 bg-bg-base/80 backdrop-blur-md">
          <nav className="max-w-[1100px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="font-extrabold tracking-widest text-xl bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-blue-400 hover:opacity-80 transition-opacity duration-300"
            >
              LEO GALEANO
            </Link>

            {/* MENÚ DE ESCRITORIO */}
            <ul className="hidden md:flex gap-6 items-center">
              <li>
                <NavLink to="/" onClick={handleHomeClick}>
                  Inicio
                </NavLink>
              </li>
              <li>
                <NavLink to="/about">Sobre</NavLink>
              </li>
              <li>
                <NavLink to="/services">Servicios</NavLink>
              </li>
              <li>
                <NavLink to="/projects">Proyectos</NavLink>
              </li>
              <li>
                <NavLink to="/experience">Experiencia</NavLink>
              </li>
              <li>
                <NavLink to="/skills">Habilidades</NavLink>
              </li>
              <li>
                <NavLink to="/blog">Blog</NavLink>
              </li>
              <li>
                <NavLink to="/contact">Contactar</NavLink>
              </li>
            </ul>

            {/* BOTÓN HAMBURGUESA MÓVIL */}
            <button
              aria-label="Abrir menú"
              className="md:hidden relative w-9 h-9 rounded-lg border border-white/10 bg-white/5"
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={`absolute left-2 right-2 top-3 h-0.5 bg-white transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              ></span>
              <span
                className={`absolute left-2 right-2 top-4.5 h-0.5 bg-white transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`absolute left-2 right-2 top-6 h-0.5 bg-white transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              ></span>
            </button>
          </nav>

          {/* MENÚ MÓVIL (Completo, sin recortar nada) */}
          {open && (
            <div className="md:hidden border-t border-white/10 bg-bg-base/95 backdrop-blur-xl absolute w-full shadow-2xl h-screen sm:h-auto overflow-y-auto">
              <ul className="flex flex-col gap-1 p-4 pb-20">
                <li>
                  <Link
                    to="/"
                    className="block py-3 px-4 hover:bg-white/5 rounded-lg text-lg text-muted"
                    onClick={handleHomeClick}
                  >
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    className="block py-3 px-4 hover:bg-white/5 rounded-lg text-lg text-muted"
                    onClick={(e) => handleSectionClick(e, "about")}
                  >
                    Sobre mí
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    className="block py-3 px-4 hover:bg-white/5 rounded-lg text-lg text-muted"
                    onClick={(e) => handleSectionClick(e, "services")}
                  >
                    Servicios
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    className="block py-3 px-4 hover:bg-white/5 rounded-lg text-lg text-muted"
                    onClick={(e) => handleSectionClick(e, "projects")}
                  >
                    Proyectos
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    className="block py-3 px-4 hover:bg-white/5 rounded-lg text-lg text-muted"
                    onClick={(e) => handleSectionClick(e, "experience")}
                  >
                    Experiencia
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    className="block py-3 px-4 hover:bg-white/5 rounded-lg text-lg text-muted"
                    onClick={(e) => handleSectionClick(e, "skills")}
                  >
                    Habilidades
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="block py-3 px-4 hover:bg-white/5 rounded-lg text-lg text-muted"
                    onClick={() => setOpen(false)}
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to="/"
                    className="block py-3 px-4 text-blue-400 font-medium hover:bg-white/5 rounded-lg text-lg"
                    onClick={(e) => handleSectionClick(e, "contact")}
                  >
                    Contactar
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </header>
      )}

      {/* 🚀 CONDICIONAL: Ajuste de layout del MAIN */}
      <main
        className={
          isLinksPage
            ? "w-full"
            : "max-w-[1100px] mx-auto px-4 sm:px-6 py-10 sm:py-12"
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Rutas Virtuales */}
          <Route path="/about" element={<HomePage />} />
          <Route path="/services" element={<HomePage />} />
          <Route path="/skills" element={<HomePage />} />
          <Route path="/contact" element={<HomePage />} />
          <Route path="/projects" element={<HomePage />} />
          <Route path="/experience" element={<HomePage />} />

          {/* ✅ NUEVA RUTA DE ENLACES */}
          <Route path="/links" element={<Links />} />

          {/* Páginas Pesadas con Suspense */}
          <Route
            path="/all-projects"
            element={
              <Suspense fallback={<PageFallback />}>
                <ProjectsPage />
              </Suspense>
            }
          />
          <Route
            path="/all-experience"
            element={
              <Suspense fallback={<PageFallback />}>
                <ExperiencePage />
              </Suspense>
            }
          />
          <Route
            path="/blog"
            element={
              <Suspense fallback={<PageFallback />}>
                <BlogPage />
              </Suspense>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <ArticlePage />
              </Suspense>
            }
          />

          {/* NUEVA RUTA: Política de Privacidad */}
          <Route path="/privacy-policy" element={<PrivacyPage />} />
        </Routes>
      </main>

      {/* 🚀 CONDICIONAL: Solo mostramos Footer si NO estamos en /links */}
      {!isLinksPage && (
        <footer className="mt-8 py-10 px-4 text-center text-sm text-muted/60 border-t border-white/5">
          <p className="mb-2">
            Este portfolio es un reflejo de mi propósito: conectar, impulsar y
            crear valor.
          </p>
          <p className="opacity-60">Gracias por llegar hasta aquí ✨</p>
          <p className="mt-4 opacity-50 text-xs">
            © {new Date().getFullYear()} Leo Galeano — Hecho con 💜 desde
            Misiones |
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors ml-1"
            >
              Política de Privacidad
            </Link>
          </p>
        </footer>
      )}

      <Suspense fallback={null}>
        {showLocalConsent && <ConsentBanner />}
      </Suspense>

      <ScrollToTop />

      {/* 👇 2. COMPONENTE SPEED INSIGHTS AGREGADO */}
      <SpeedInsights />
    </div>
  );
}
