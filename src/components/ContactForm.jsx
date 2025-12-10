import React, { useState } from "react";
import { submitToHubSpot, trackFormEvent } from "../utils/hubspotTracking.js";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    otherContact: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✨ AI: Nuevo estado para mostrar que la IA está pensando
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = "Por favor ingresa tu correo";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "El formato del correo no es válido";
    if (!formData.firstName.trim())
      newErrors.firstName = "No olvides tu nombre";
    if (!formData.lastName.trim()) newErrors.lastName = "Falta tu apellido";
    if (!formData.message.trim())
      newErrors.message = "Cuéntame un poco sobre tu proyecto";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));

    trackFormEvent("form_field_interaction", {
      field_name: name,
      field_filled: !!value.trim(),
    });
  };

  // ✨ AI: Versión limpia para Producción
  const analyzeMessageWithAI = async (text, name) => {
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, name: name }),
      });

      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      return null; // Fallo silencioso, no bloquea al usuario
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      trackFormEvent("form_validation_error", {
        errors: Object.keys(errors),
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      // ✨ AI: Paso 1 - Analizar con LAIA
      setIsAnalyzing(true);
      const aiAnalysis = await analyzeMessageWithAI(
        formData.message,
        formData.firstName
      );
      setIsAnalyzing(false);

      // Preparamos los datos para HubSpot
      let finalFormData = { ...formData };

      // ✨ AI: Si hubo análisis, lo inyectamos al final del mensaje para que Leo lo vea en el CRM
      if (aiAnalysis) {
        const analysisText = `
        
        --- 🤖 ANÁLISIS DE LAIA ---
        🏷️ Categoría: ${aiAnalysis.category}
        🔥 Urgencia: ${aiAnalysis.urgency}
        🎭 Sentimiento: ${aiAnalysis.sentiment}
        📝 Resumen: ${aiAnalysis.summary}
        💡 Sugerencia: ${aiAnalysis.suggested_action}
        ---------------------------
        `;
        finalFormData.message = formData.message + analysisText;

        // Opcional: Si es SPAM detectado, podríamos frenar el envío aquí.
        // if (aiAnalysis.category === 'Spam') throw new Error("Spam detectado por IA");
      }

      trackFormEvent("form_submission_started", {
        has_phone: !!formData.phone,
        has_other_contact: !!formData.otherContact,
        message_length: formData.message.length,
        ai_category: aiAnalysis?.category || "Not Analyzed", // Tracking extra
      });

      // ✨ AI: Paso 2 - Enviar a HubSpot (con el análisis adjunto)
      await submitToHubSpot(finalFormData, {
        source: "portfolio_contact_form",
        version: "2.1",
        maxRetries: 3,
        retryDelay: 1500,
      });

      setSubmitted(true);

      trackFormEvent("form_submission_success", {
        submission_time: Date.now(),
        form_version: "2.1",
      });
    } catch (err) {
      console.error("Form submission error:", err);
      setSubmitError(
        "Algo salió mal al enviar tu mensaje. ¿Podrías intentar de nuevo?"
      );

      trackFormEvent("form_submission_error", {
        error_message: err.message,
        error_type: err.name || "Unknown",
      });
    } finally {
      setIsSubmitting(false);
      setIsAnalyzing(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      email: "",
      firstName: "",
      lastName: "",
      phone: "",
      otherContact: "",
      message: "",
    });
    setErrors({});
    setSubmitError("");

    trackFormEvent("form_reset", {});
  };

  if (submitted) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-12">
        <div className="mb-6">
          <svg
            className="w-16 h-16 text-green-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">
          ¡Mensaje Enviado!
        </h3>
        <p className="text-muted text-center max-w-md mb-8">
          Gracias por escribirme. He recibido tu consulta correctamente y te
          responderé a la brevedad.
        </p>

        <button
          onClick={resetForm}
          className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          type="button"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="form-grid">
        {submitError && (
          <div className="form-error-box flex items-center gap-3">
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{submitError}</span>
          </div>
        )}

        <div className="form-grid-cols">
          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Correo <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-input ${errors.email ? "error" : ""}`}
              placeholder="tu@email.com"
              required
              autoComplete="email"
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="form-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="firstName" className="form-label">
              Nombre <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`form-input ${errors.firstName ? "error" : ""}`}
              placeholder="Tu nombre"
              required
              autoComplete="given-name"
              aria-describedby={
                errors.firstName ? "firstName-error" : undefined
              }
            />
            {errors.firstName && (
              <p id="firstName-error" className="form-error" role="alert">
                {errors.firstName}
              </p>
            )}
          </div>
        </div>

        <div className="form-grid-cols">
          <div className="form-field">
            <label htmlFor="lastName" className="form-label">
              Apellido <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`form-input ${errors.lastName ? "error" : ""}`}
              placeholder="Tu apellido"
              required
              autoComplete="family-name"
              aria-describedby={errors.lastName ? "lastName-error" : undefined}
            />
            {errors.lastName && (
              <p id="lastName-error" className="form-error" role="alert">
                {errors.lastName}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="phone" className="form-label">
              N° de Teléfono
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-input"
              placeholder="+54 9 11 1234-5678"
              autoComplete="tel"
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="otherContact" className="form-label">
            Otra Forma de Contacto
          </label>
          <input
            type="text"
            id="otherContact"
            name="otherContact"
            value={formData.otherContact}
            onChange={handleChange}
            className="form-input"
            placeholder="LinkedIn, WhatsApp, Instagram, etc."
          />
        </div>

        <div className="form-field">
          <label htmlFor="message" className="form-label">
            Mensaje <span className="text-red-400">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={`form-input form-textarea ${
              errors.message ? "error" : ""
            }`}
            placeholder="Cuéntame sobre tu proyecto, idea o en qué puedo ayudarte..."
            rows="4"
            required
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="form-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="form-submit flex justify-center items-center gap-2 group"
          aria-describedby="form-note"
        >
          {/* ✨ AI: Feedback visual de que LAIA está pensando */}
          {isAnalyzing ? (
            <>
              <span>Analizando con IA...</span>
              <div className="w-4 h-4 border-2 border-violet-400 border-t-transparent rounded-full animate-spin"></div>
            </>
          ) : isSubmitting ? (
            <>
              <span>Enviando...</span>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            </>
          ) : (
            <span className="group-hover:scale-105 transition-transform">
              Enviar mensaje
            </span>
          )}
        </button>

        <div id="form-note" className="form-note">
          <p>
            Los campos con <span className="text-red-400">*</span> son
            obligatorios.
          </p>
          <small className="text-xs opacity-60 mt-2 block">
            Al enviar este formulario aceptas que tus datos sean procesados para
            responder tu consulta. Los datos se envían de forma segura y no se
            comparten con terceros.
          </small>
        </div>
      </form>
    </div>
  );
};

export default React.memo(ContactForm);
