import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const PrivacyPage = () => {
  // Scrollear al inicio automáticamente al entrar
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fecha dinámica
  const currentDate = new Date().toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="py-12 md:py-20 animate-fade-in">
      {/* HEADER DE LA PÁGINA */}
      <div className="max-w-4xl mx-auto mb-12 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
          Política de Privacidad
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Transparencia total sobre cómo recopilamos, usamos y protegemos tus
          datos.
        </p>

        <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-muted/80">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Última actualización: {currentDate}
        </div>
      </div>

      {/* CONTENEDOR PRINCIPAL TIPO DOCUMENTO */}
      <div className="max-w-4xl mx-auto bg-card-1 card-glass border-glow-1 rounded-3xl p-8 md:p-12 shadow-2xl">
        {/* NOTA INTRODUCTORIA (CORREGIDA: Enlaces Clicables) */}
        <div className="mb-10 p-5 rounded-xl bg-violet-500/10 border border-violet-500/20">
          <p className="text-sm text-violet-200 leading-relaxed">
            <strong>Nota:</strong> Esta política se aplica a los servicios
            digitales de Leo Galeano, incluyendo:
          </p>
          <ul className="list-disc pl-5 mt-2 text-sm text-violet-200 space-y-1">
            <li>
              Portfolio Personal:{" "}
              <a
                href="https://leogaleano.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline hover:text-blue-300 transition-colors"
              >
                leogaleano.vercel.app
              </a>
            </li>
            <li>
              CV Online Interactivo:{" "}
              <a
                href="https://cv-leogaleano.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline hover:text-blue-300 transition-colors"
              >
                cv-leogaleano.vercel.app
              </a>
            </li>
          </ul>
        </div>

        {/* SECCIÓN 1 */}
        <section className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
            1. Información que Recopilamos
          </h2>

          <h3 className="text-xl font-semibold text-blue-400">
            Datos proporcionados directamente
          </h3>
          <p className="text-muted leading-relaxed">
            Cuando utilizas nuestros formularios de contacto, recopilamos:
          </p>
          <ul className="list-disc pl-6 text-muted space-y-1">
            <li>
              <strong>Datos personales:</strong> Nombre, apellido, correo
              electrónico.
            </li>
            <li>
              <strong>Datos opcionales:</strong> Número de teléfono u otros
              medios de contacto.
            </li>
            <li>
              <strong>Mensaje:</strong> El contenido de tu consulta profesional.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-blue-400 mt-6">
            Datos automáticos
          </h3>
          <p className="text-muted leading-relaxed">
            Para garantizar la seguridad y mejorar el rendimiento, registramos
            datos técnicos como tu dirección IP (anonimizada), tipo de
            navegador, dispositivo y métricas de navegación.
          </p>
        </section>

        {/* SECCIÓN 2 */}
        <section className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
            2. Uso de la Información
          </h2>
          <ul className="space-y-3 text-muted list-disc pl-6">
            <li>
              <strong className="text-white">Comunicación:</strong> Responder a
              tus solicitudes laborales o de colaboración.
            </li>
            <li>
              <strong className="text-white">Gestión de Leads:</strong> Procesar
              tu contacto en nuestro CRM (HubSpot) para un seguimiento
              profesional.
            </li>
            <li>
              <strong className="text-white">Mejora Continua:</strong> Analizar
              qué secciones del portfolio son más relevantes.
            </li>
          </ul>
        </section>

        {/* SECCIÓN 3 (CORREGIDA: Detalles GA4 completos) */}
        <section className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
            3. Cookies y Tecnologías de Seguimiento
          </h2>

          <div className="space-y-6">
            {/* Cookies Esenciales */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <h4 className="font-bold text-white mb-2">Cookies Esenciales</h4>
              <p className="text-sm text-muted">
                Necesarias para la navegación, seguridad (protección contra
                bots) y recordar tus preferencias de privacidad. Siempre
                activas.
              </p>
            </div>

            {/* Google Analytics 4 */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <h4 className="font-bold text-white mb-2">
                Google Analytics 4 (Analítica)
              </h4>
              <p className="text-sm text-muted mb-3">
                Utilizamos GA4 para entender el tráfico. Cubre las siguientes
                propiedades:
              </p>
              <ul className="space-y-2 text-sm text-muted bg-black/20 p-3 rounded-lg border border-white/5 font-mono">
                <li className="flex justify-between">
                  <span>Portfolio Personal:</span>
                  <span className="text-blue-300">G-SKXCYQ2C58</span>
                </li>
                <li className="flex justify-between border-t border-white/5 pt-2">
                  <span>CV Online:</span>
                  <span className="text-blue-300">G-GKY94EY8CK</span>
                </li>
              </ul>
            </div>

            {/* Cookies de Marketing */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <h4 className="font-bold text-white mb-1">HubSpot CRM</h4>
                <p className="text-sm text-muted">
                  Vincula tu visita con el envío del formulario para
                  contextualizar tu solicitud.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <h4 className="font-bold text-white mb-1">Google AdSense</h4>
                <p className="text-sm text-muted">
                  Personalización de anuncios (Publisher ID:
                  ca-pub-8528822393304036).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 4 */}
        <section className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
            4. Terceros y Seguridad
          </h2>
          <p className="text-muted leading-relaxed">
            Compartimos datos estrictamente necesarios con proveedores que
            garantizan la seguridad de la información bajo estándares
            internacionales:
          </p>
          <ul className="list-disc pl-6 text-muted space-y-1">
            <li>
              <strong>Vercel Inc.:</strong> Alojamiento web e infraestructura.
            </li>
            <li>
              <strong>HubSpot:</strong> Procesamiento seguro de datos de
              contacto.
            </li>
            <li>
              <strong>Google:</strong> Procesamiento de datos de tráfico (sujeto
              a consentimiento).
            </li>
          </ul>
        </section>

        {/* SECCIÓN 5 */}
        <section className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
            5. Tus Derechos
          </h2>
          <p className="text-muted leading-relaxed">
            Tienes derecho a acceder, rectificar o solicitar la eliminación de
            tus datos personales. También puedes retirar tu consentimiento para
            el uso de cookies mediante el banner de configuración o los ajustes
            de tu navegador.
          </p>
        </section>

        {/* CONTACTO */}
        <section className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-violet-500/10 to-blue-500/10 border border-white/10 text-center">
          <h3 className="text-lg font-bold text-white mb-2">6. Contacto</h3>
          <p className="text-muted text-sm mb-4">
            Si tienes dudas sobre esta política, comunícate directamente
            conmigo:
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm">
            <a
              href="mailto:leogaleano.pro@gmail.com"
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5 flex items-center gap-2"
            >
              📧 leogaleano.pro@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/leonardogaleano"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-blue-400 transition-colors border border-white/5 flex items-center gap-2"
            >
              🔗 LinkedIn
            </a>
          </div>
        </section>
      </div>

      {/* BOTÓN VOLVER ABAJO */}
      <div className="text-center mt-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
        >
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
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
};

export default PrivacyPage;
