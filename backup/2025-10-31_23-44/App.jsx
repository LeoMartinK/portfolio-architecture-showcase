import React, { useState, useEffect } from 'react'
import './index.css'
import './enhanced.css'
import Loader from './components/Loader.jsx'

export default function App() {
  const [open, setOpen] = useState(false)
  const [formReady, setFormReady] = useState(false)

  useEffect(() => {
    const onHash = () => setOpen(false)
    const onEsc = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onEsc)
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('keydown', onEsc) }
  }, [])

  // HubSpot form loader
  useEffect(() => {
    const mountForm = () => {
      if (window.hbspt?.forms?.create) {
        window.hbspt.forms.create({
          portalId: '46678221',
          formId: '4abb3faf-f218-4fa0-888c-92d359a5fc14',
          region: 'na1',
          target: '#hubspotFormContainer',
          onFormReady: () => setFormReady(true)
        })
      }
    }
    const existing = document.getElementById('hs-forms')
    if (!existing) {
      const s = document.createElement('script')
      s.id = 'hs-forms'
      s.type = 'text/javascript'
      s.charset = 'utf-8'
      s.src = 'https://js.hsforms.net/forms/embed/v2.js'
      s.onload = mountForm
      document.body.appendChild(s)
    } else {
      mountForm()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg-1)] text-[var(--muted)] antialiased">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(4,4,20,0.45)] backdrop-blur-md">
        <nav className="max-w-[1100px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="font-extrabold tracking-widest text-lg sm:text-xl text-white">LEO · GALEANO</a>
          <ul className="hidden md:flex gap-4 items-center">
            <li><a href="#about" className="link-underline">Sobre</a></li>
            <li><a href="#services" className="link-underline">Servicios</a></li>
            <li><a href="#experience" className="link-underline">Experiencia</a></li>
            <li><a href="#skills" className="link-underline">Habilidades</a></li>
            <li><a href="#contact" className="link-underline">Contactar</a></li>
          </ul>
          <button aria-label="Abrir menú" className="md:hidden relative w-9 h-9 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]" onClick={() => setOpen(v=>!v)}>
            <span className={`absolute left-2 right-2 top-3 h-0.5 bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`}></span>
            <span className={`absolute left-2 right-2 top-4.5 h-0.5 bg-white transition-opacity ${open ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`absolute left-2 right-2 top-6 h-0.5 bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`}></span>
          </button>
        </nav>
        <div className={`md:hidden fixed inset-0 z-30 transition ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={()=>setOpen(false)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
          <div className={`absolute right-0 top-0 h-full w-72 max-w-[80%] bg-[var(--bg-2)] border-l border-[rgba(255,255,255,0.06)] p-6 transform transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`} onClick={(e)=>e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <span className="font-bold">Menú</span>
              <button className="a-strong px-2 py-1" onClick={()=>setOpen(false)}>Cerrar</button>
            </div>
            <ul className="mt-6 space-y-3 text-base">
              <li><a href="#about" onClick={()=>setOpen(false)} className="link-underline">Sobre</a></li>
              <li><a href="#services" onClick={()=>setOpen(false)} className="link-underline">Servicios</a></li>
              <li><a href="#experience" onClick={()=>setOpen(false)} className="link-underline">Experiencia</a></li>
              <li><a href="#skills" onClick={()=>setOpen(false)} className="link-underline">Habilidades</a></li>
              <li><a href="#contact" onClick={()=>setOpen(false)} className="link-underline inline-block">Contactar</a></li>
            </ul>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {/* HERO */}
        <section id="hero" className="grid gap-8 md:grid-cols-2 items-center">
          <div>
            <div className="inline-block mb-3 p-1 rounded-md a-strong">Asistente Contable · Marketing Digital</div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">Leo Galeano</h1>
            <p className="mt-4 max-w-xl">Combino rigor contable con estrategia digital para potenciar marcas personales y optimizar procesos financieros. Disponible para posiciones full‑time y trabajos freelance.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/leo-galeano-cv.pdf" target="_blank" rel="noopener" className="btn-ghost">Descargar CV</a>
              <a href="https://github.com/" target="_blank" rel="noopener" className="btn-ghost">GitHub</a>
              <a href="https://linkedin.com/in/" target="_blank" rel="noopener" className="btn-ghost">LinkedIn</a>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <div className="p-3 card-glass border-glow-1">Especialidad: Gestión contable y branding</div>
              <div className="p-3 card-glass border-glow-1">Ubicación: [LOCATION_PLACEHOLDER]</div>
            </div>
          </div>
          <div className="flex justify-center order-first md:order-none">
            <div className="w-48 h-48 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-2xl bg-grad-primary p-1 card-glass border-glow-1">
              <div className="w-full h-full rounded-2xl bg-[var(--card-1)] flex items-center justify-center text-white">Avatar</div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="about" className="mt-16">
          <h2 className="text-2xl font-semibold text-white">Servicios</h2>
          <p className="mt-2 max-w-prose">Áreas en las que puedo colaborar o liderar proyectos.</p>
          <div id="services" className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="p-6 rounded-2xl card-glass border-glow-1">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-grad-royal" />
                <h3 className="font-bold text-lg text-white">Soporte Contable & Control</h3>
              </div>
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
            <article className="p-6 rounded-2xl card-glass border-glow-1">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-grad-primary" />
                <h3 className="font-bold text-lg text-white">Branding & Marketing Digital</h3>
              </div>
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
            <article className="p-6 rounded-2xl card-glass border-glow-1">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-grad-deep" />
                <h3 className="font-bold text-lg text-white">Optimización de LinkedIn para empleo</h3>
              </div>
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
        <section id="experience" className="mt-16">
          <h2 className="text-2xl font-semibold text-white">Experiencia</h2>
          <p className="mt-2 max-w-prose">Resumen relevante para candidaturas y freelance.</p>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--card-1)] card-glass border-glow-1">
              <h3 className="font-bold text-white">Asesor de Gestión Administrativa (Voluntariado)</h3>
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
                  <div className="text-xl font-bold text白">95%</div>
                  <div className="text-xs">mejoras en tiempos de respuesta (ej.)</div>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-[var(--card-1)] card-glass border-glow-1">
              <h3 className="font-bold text-white">Proyectos y colaboraciones</h3>
              <p className="mt-2 text-sm">Proyectos freelance y colaboraciones disponibles a pedido.</p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mt-16">
          <h2 className="text-2xl font-semibold text-white">Habilidades</h2>
          <p className="mt-2 max-w-prose">Separado por bloques: técnicas (hard) y relacionales (soft).</p>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--card-1)] card-glass border-glow-1">
              <h4 className="font-semibold text-white">Técnicas</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Contabilidad','Excel avanzado','Conciliaciones','Reporting','Automatizaciones','Canva','LinkedIn SEO'].map(s=> (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-[var(--card-1)] card-glass border-glow-1">
              <h4 className="font-semibold text-white">Blandas</h4>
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
        <section id="contact" className="mt-16">
          <h2 className="text-2xl font-semibold text-white">Contacto</h2>
          <p className="mt-2 max-w-prose">Conecta para ofertas laborales, colaboraciones o proyectos freelance.</p>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--card-1)] card-glass border-glow-1">
              <h4 className="font-semibold text-white">Enlaces</h4>
              <ul className="mt-3">
                <li>Email: <a href="mailto:leogaleano.pro@gmail.com" className="link-underline">leogaleano.pro@gmail.com</a></li>
                <li>LinkedIn: <a href="https://linkedin.com/in/leonardogaleano" target="_blank" rel="noopener" className="link-underline">linkedin.com/in/leo</a></li>
                <li>WhatsApp: <a href="https://wa.me/message/BJ4YCZ4WN4CYE1" target="_blank" rel="noopener" className="link-underline">Enviar mensaje</a></li>
              </ul>
              <p className="mt-4 text-sm">Disponibilidad: inmediata / remoto-híbrido</p>
            </div>
            <div className="p-6 rounded-2xl bg-[var(--card-1)] card-glass border-glow-1">
              <h4 className="font-semibold text-white">Formulario</h4>
              <p className="text-sm">Formulario embebido (HubSpot).</p>
              {!formReady && <Loader />}
              <div id="hubspotFormContainer" className="mt-4"></div>
            </div>
          </div>
        </section>

        <footer className="mt-16 py-8 text-sm text-center text-[rgba(255,255,255,0.6)]">© {new Date().getFullYear()} Leo Galeano — Disponible para empleo y freelance</footer>
      </main>
    </div>
  )
}
