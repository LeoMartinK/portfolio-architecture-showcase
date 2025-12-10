import React from "react";
import ContactForm from "../ContactForm.jsx";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 mt-16 mb-0">
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-white">Contacto</h2>
        <p className="mt-2 max-w-prose text-muted">
          ¿Tienes una propuesta o proyecto en mente? Hablemos. Disponible para
          colaboraciones freelance y posiciones full-time.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* COLUMNA IZQUIERDA: REDES (SE QUEDA IGUAL) */}
        <div className="space-y-6">
          {/* Email */}
          <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1 hover:shadow-lg transition-all">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span>📧</span> Email
            </h3>
            <a
              href="mailto:leogaleano.pro@gmail.com"
              className="text-blue-400 hover:text-white transition-colors text-lg font-medium break-all"
            >
              leogaleano.pro@gmail.com
            </a>
          </div>

          {/* Ubicación */}
          <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span>📍</span> Ubicación
            </h3>
            <p className="text-muted">Posadas, Misiones, Argentina (GMT-3)</p>
            <p className="text-xs text-muted/60 mt-1">
              Disponible para trabajo remoto global
            </p>
          </div>

          {/* Redes */}
          <div className="p-6 rounded-2xl bg-card-1 card-glass border-glow-1">
            <h3 className="text-lg font-bold text-white mb-4">
              Redes & Mensajería
            </h3>
            <div className="flex gap-6 items-center">
              <a
                href="https://linkedin.com/in/leonardogaleano"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                title="LinkedIn"
              >
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://github.com/LeoMartinK"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                title="GitHub"
              >
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0024 12.017C24 6.484 19.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="https://wa.me/message/BJ4YCZ4WN4CYE1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                title="WhatsApp"
              >
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </a>
              <a
                href="https://signal.me/#eu/OzKVUoNThKK-7_NbklsBa4zpSR6wPUoWBcOK41xNV015QfBZkPxOypoOaD_8i5gz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-1"
                title="Signal"
              >
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.04 12.86c0 5.33-3.5 9.04-8.13 9.04-1.13 0-2.35-.2-3.45-.67l-.19-.08-.85 2.85h-2.7l.86-2.87C2.05 18.68.15 15.83.15 12.32c0-5.5 4.53-10.02 10.6-10.02 5.63 0 9.76 4.33 8.29 10.56zm-5.56-6c-2.23 0-3.71 1.55-3.71 3.17 0 1.21.8 2.08 2.21 2.92.81.48 1.35.93 1.35 1.74 0 .75-.58 1.23-1.44 1.23-.9 0-1.55-.4-2-1.31l-2.01.79c.67 1.62 2.08 2.44 4 2.44 2.35 0 3.88-1.52 3.88-3.19 0-1.27-.82-2.1-2.27-2.94-.83-.48-1.33-.9-1.33-1.71 0-.67.54-1.13 1.31-1.13.83 0 1.46.42 1.81 1.19l1.94-.88c-.6-1.5-2-2.32-3.75-2.32z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: FORMULARIO - CAJA ESTÁTICA */}
        {/* Usamos las clases visuales (bg-card-1, card-glass, border-glow-1) para que tenga fondo y borde. */}
        {/* IMPORTANTE: NO agregamos 'transition', 'transform' ni 'hover:shadow' para evitar el zoom y el doble efecto de movimiento. */}
        <div className="rounded-2xl bg-card-1 card-glass border-glow-1 p-6 md:p-8">
          <h3 className="text-lg font-bold text-white mb-6">
            Envíame un mensaje
          </h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
