// =========================
// src/App.jsx
// =========================
import React from 'react'
import './index.css'
import './enhanced.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--muted)] antialiased">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[rgba(4,4,20,0.4)] border-b border-[rgba(255,255,255,0.04)]">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="font-bold tracking-widest text-xl text-white">LEO · GALEANO</a>
          <ul className="flex gap-4 items-center">
            <li><a href="#about" className="link-underline focus-visible:outline-focus">Sobre</a></li>
            <li><a href="#services" className="link-underline">Servicios</a></li>
            <li><a href="#experience" className="link-underline">Experiencia</a></li>
            <li><a href="#skills" className="link-underline">Habilidades</a></li>
            <li><a href="#contact" className="btn-cta">Contactar</a></li>
          </ul>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* HERO */}
        <section id="hero" className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-block mb-3 p-1 rounded-md .a-strong">Asistente Contable · Marketing Digital</div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">Leo Galeano</h1>
            <p className="mt-4 max-w-xl">Combino rigor contable con estrategia digital para potenciar marcas personales y optimizar procesos financieros. Disponible para posiciones full‑time y trabajos freelance.</p>

            <div className="mt-6 flex gap-3">
              <a href="/leo-galeano-cv.pdf" target="_blank" rel="noopener" className="btn-cta">Descargar CV</a>
              <a href="https://github.com/" target="_blank" rel="noopener" className="btn-ghost">GitHub</a>
              <a href="https://linkedin.com/in/" target="_blank" rel="noopener" className="btn-ghost">LinkedIn</a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 text-sm">
              <div className="p-3 card-glow">Especialidad: Gestión contable y branding</div>
              <div className="p-3 card-glow">Ubicación: [LOCATION_PLACEHOLDER]</div>
            </div>

          </div>

          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] p-1 card-glow">
              <div className="w-full h-full rounded-2xl bg-[var(--card)] flex items-center justify-center text-white">Avatar</div>
            </div>
          </div>
        </section>

        {/* ABOUT / SERVICES */}
        <section id="about" className="mt-12">
          <h2 className="text-2xl font-semibold text-white">Servicios</h2>
          <p className="mt-2 max-w-prose">Áreas en las que puedo colaborar o liderar proyectos.</p>

          <div id="services" className="mt-6 grid md:grid-cols-3 gap-6">
            <article className="p-6 rounded-2xl card-glow bg-[var(--card)]">
              <h3 className="font-bold text-lg">Soporte Contable & Control</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-[var(--muted)]">
                <li>Conciliaciones bancarias y control de caja</li>
                <li>Reportes mensuales e indicadores (KPIs)</li>
                <li>Estandarización de procesos y documentación</li>
              </ul>
              <div className="mt-4 flex gap-2 flex-wrap text-xs">
                <span className="tag">Excel avanzado</span>
                <span className="tag">Conciliaciones</span>
                <span className="tag">Control interno</span>
              </div>
            </article>

            <article className="p-6 rounded-2xl card-glow bg-[var(--card)]">
              <h3 className="font-bold text-lg">Branding & Marketing Digital</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-[var(--muted)]">
                <li>Personal branding y estrategia de contenidos</li>
                <li>Optimización de perfiles (LinkedIn SEO)</li>
                <li>Calendarios de contenido y copy para redes</li>
              </ul>
              <div className="mt-4 flex gap-2 flex-wrap text-xs">
                <span className="tag">LinkedIn</span>
                <span className="tag">Canva</span>
                <span className="tag">Automatizaciones</span>
              </div>
            </article>

            <article className="p-6 rounded-2xl card-glow bg-[var(--card)]">
              <h3 className="font-bold text-lg">Optimización de LinkedIn para empleo</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-[var(--muted)]">
                <li>Diagnóstico del perfil y keywords</li>
                <li>Reescritura de extracto y experiencias con filtros ATS</li>
                <li>Estrategia de publicaciones y networking</li>
              </ul>
              <div className="mt-4 flex gap-2 flex-wrap text-xs">
                <span className="tag">ATS-friendly</span>
                <span className="tag">SEO</span>
                <span className="tag">Networking</span>
              </div>
            </article>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mt-12">
          <h2 className="text-2xl font-semibold text-white">Experiencia</h2>
          <p className="mt-2 max-w-prose">Resumen relevante para candidaturas y freelance.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--card)] card-glow">
              <h3 className="font-bold">Asesor de Gestión Administrativa (Voluntariado)</h3>
              <p className="text-sm opacity-90">Asociación de Jubilados y Pensionados “Mi Casita” — [LOCATION_PLACEHOLDER] · 2010–2021</p>
              <ul className="mt-3 list-disc pl-5 text-sm">
                <li>Asesoramiento a tesorería y dirección en procesos administrativos</li>
                <li>Gestión de cuentas y facturación; manejo de proveedores</li>
                <li>Atención a socios y planificación operativa</li>
              </ul>

              <div className="mt-4 flex gap-3">
                <div className="metric">
                  <div className="text-xl font-bold text-white">+12</div>
                  <div className="text-xs">años de voluntariado</div>
                </div>
                <div className="metric">
                  <div className="text-xl font-bold text-white">95%</div>
                  <div className="text-xs">mejoras en tiempos de respuesta (ej.)</div>
                </div>
              </div>
            </div>

            {/* Placeholder for a future professional experience or project */}
            <div className="p-6 rounded-2xl bg-[var(--card)]">
              <h3 className="font-bold">Proyectos y colaboraciones</h3>
              <p className="mt-2 text-sm">Proyectos freelance y colaboraciones disponibles a pedido.</p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mt-12">
          <h2 className="text-2xl font-semibold text-white">Habilidades</h2>
          <p className="mt-2 max-w-prose">Separado por bloques: técnicas (hard) y relacionales (soft).</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--card)] card-glow">
              <h4 className="font-semibold">Técnicas</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Contabilidad','Excel avanzado','Conciliaciones','Reporting','Automatizaciones','Canva','LinkedIn SEO'].map(s=> (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--card)] card-glow">
              <h4 className="font-semibold">Blandas</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Comunicación','Organización','Resolución proactiva','Trabajo en equipo','Gestión del tiempo'].map(s=> (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded bg-[rgba(255,255,255,0.02)]">Herramientas: Excel, Google Sheets, HubSpot, Canva, Notion</div>
            <div className="p-4 rounded bg-[rgba(255,255,255,0.02)]">Metodologías: Lean, 5S (básico), Documentación SOP</div>
            <div className="p-4 rounded bg-[rgba(255,255,255,0.02)]">Idiomas: Español (nativo), Inglés (intermedio)</div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-12">
          <h2 className="text-2xl font-semibold text-white">Contacto</h2>
          <p className="mt-2 max-w-prose">Conecta para ofertas laborales, colaboraciones o proyectos freelance.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--card)] card-glow">
              <h4 className="font-semibold">Enlaces</h4>
              <ul className="mt-3">
                <li>Email: <a href="mailto:leogaleano.pro@gmail.com" className="link-underline">leogaleano.pro@gmail.com</a></li>
                <li>LinkedIn: <a href="https://linkedin.com/in/" target="_blank" rel="noopener" className="link-underline">linkedin.com/in/leo</a></li>
                <li>WhatsApp: <a href="https://wa.me/" target="_blank" rel="noopener" className="link-underline">Enviar mensaje</a></li>
              </ul>

              <p className="mt-4 text-sm">Disponibilidad: inmediata / remoto-híbrido</p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--card)] card-glow">
              <h4 className="font-semibold">Formulario</h4>
              <p className="text-sm">Formulario embebido (HubSpot) — integrado visualmente en la página.</p>

              {/* HubSpot embed - sustituir portalId y formId por los reales */}
              <div id="hubspot-form" className="mt-4">
                <div id="hubspotFormContainer"></div>

                <script
                  dangerouslySetInnerHTML={{__html: `
                  (function() {
                    var script = document.createElement('script');
                    script.src = 'https://js.hsforms.net/forms/v2.js';
                    script.onload = function() {
                      if(window.hbspt) {
                        window.hbspt.forms.create({
                          region: 'na1',
                          portalId: '46678221',
                          formId: '4abb3faf-f218-4fa0-888c-92d359a5fc14',
                          target: '#hubspotFormContainer'
                        })
                      }
                    };
                    document.body.appendChild(script);
                  })();
                `}} />

              </div>
            </div>
          </div>
        </section>

        <footer className="mt-12 py-8 text-sm text-center text-[rgba(255,255,255,0.5)]">© {new Date().getFullYear()} Leo Galeano — Disponible para empleo y freelance</footer>
      </main>
    </div>
  )
}

// =========================
// src/index.css (tailwind + variables)
// =========================
/*
  - Import Tailwind in your project and ensure this file is imported in main.jsx
  - Google Fonts import should go at the top of this file.
*/

:root{
  --bg: #040414;
  --card: #040434;
  --muted: #d9d5fc;
  --accent: #5706f3;
  --accent-2: #24C1fb;
  --accent-3: #8404dc;
  --accent-4: #6623fb;
  --accent-5: #2cc06a;
  --glass: rgba(255,255,255,0.06);
  --gradient-1: linear-gradient(135deg, var(--accent), var(--accent-2));
  --gradient-2: linear-gradient(135deg, var(--accent-3), var(--accent-4));
}

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root { height: 100%; }
body { font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; }

/* focus-visible outline for accessibility */
:focus-visible { outline: 3px solid transparent; box-shadow: 0 0 0 3px rgba(87,6,243,0.25); border-radius: 6px; }

/* small helpers */
.tag{ @apply text-xs px-2 py-1 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.03)]; }
.card-glow{ @apply transition-transform duration-200; }

/* Buttons - use utility classes in HTML for consistent look */
.btn-cta{ @apply inline-block px-4 py-2 rounded-md font-semibold text-white bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] shadow-md; }
.btn-ghost{ @apply inline-block px-4 py-2 rounded-md text-[var(--muted)] border border-[rgba(255,255,255,0.04)]; }
.link-underline{ @apply relative inline-block; }
.link-underline::after{ content:''; position:absolute; left:0; bottom:-2px; height:2px; width:100%; background:linear-gradient(90deg,var(--accent),var(--accent-2)); transform:scaleX(0); transform-origin:left; transition:transform .25s ease; }
.link-underline:hover::after{ transform:scaleX(1); }

// =========================
// src/enhanced.css (custom glow + classes)
// =========================
/* Additional visual helpers referenced in prompt */
.a-strong{ padding:6px 10px; border-radius:8px; background:linear-gradient(90deg, rgba(87,6,243,0.08), rgba(36,193,251,0.04)); display:inline-block; }
.card-glow{ border: 1px solid rgba(120,90,255,0.06); box-shadow: 0 6px 18px rgba(7,4,60,0.6); }
.btn-cta{ transition: transform .18s ease, box-shadow .18s ease; }
.btn-cta:hover{ transform:translateY(-3px); box-shadow: 0 10px 30px rgba(36,193,251,0.08); }

// =========================
// Nota de despliegue
// =========================
/*
  - main.jsx debe importar index.css y enhanced.css en ese orden:
      import './index.css'
      import './enhanced.css'

  - vite.config.js: evita usar base: './' para compatibilidad con Vercel
  - En GitHub repo: agrega archivo leo-galeano-cv.pdf en /public
  - Para el formulario HubSpot sustituir YOUR_PORTAL_ID y YOUR_FORM_ID por los reales
  - Comandos de despliegue:
      npm run build
      git push origin main
      conectar repo a Vercel (import desde GitHub)

  - Recomendaciones de SEO/Accessibility: alt en avatar, labels en formularios, pruebas Lighthouse.
*/
