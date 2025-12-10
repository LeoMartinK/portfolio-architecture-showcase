import { useState, useEffect } from "react";
import {
  iosScrollLock,
  applyiOSClasses,
  detectiOS,
} from "../utils/browserDetect";

const ConsentBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Safari localStorage safe check
  const safeLocalStorage = {
    getItem: (key) => {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        console.warn("localStorage blocked:", e);
        return null;
      }
    },
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch (e) {
        console.warn("localStorage blocked:", e);
        return false;
      }
    },
  };

  // Aplicar classes iOS al cargar
  useEffect(() => {
    applyiOSClasses();
  }, []);

  useEffect(() => {
    // iOS detection
    const ios = detectiOS();

    if (ios.isIOS && ios.isSafari) {
      console.log("[ConsentBanner] iOS detected:", ios);
    }

    // Check if user has already made a choice
    const consent = safeLocalStorage.getItem("lmk_consent");

    if (!consent) {
      const delay = ios.isIOS && ios.isSafari ? 500 : 2000;

      setTimeout(() => {
        console.log("[ConsentBanner] Showing banner");
        setShowBanner(true);
        setTimeout(() => setIsVisible(true), 100);
      }, delay);
    } else {
      console.log("[ConsentBanner] Consent already given:", consent);

      // 🔄 REACTIVACIÓN AL RECARGAR:
      // Si el usuario ya había aceptado antes, volvemos a activar Analytics
      // para esta nueva sesión/página.
      if (consent === "accepted") {
        if (typeof window.enableAnalyticsConsent === "function") {
          window.enableAnalyticsConsent();
        }
      }
    }
  }, []);

  // iOS 26+ aware scroll lock
  useEffect(() => {
    if (showBanner && isVisible) {
      iosScrollLock.lock();
      return () => {
        iosScrollLock.unlock();
      };
    }
  }, [showBanner, isVisible]);

  // Focus management
  useEffect(() => {
    if (isVisible) {
      const titleElement = document.getElementById("consent-title");
      if (titleElement) {
        titleElement.focus();
      }
    }
  }, [isVisible]);

  // 👇 AQUÍ ESTÁ EL CAMBIO CRÍTICO 👇
  const handleAcceptAll = () => {
    console.log("[ConsentBanner] User accepted");

    // 1. Activar el "Interruptor Maestro" del index.html
    // Esto quita el freno de mano de Analytics (analytics_storage: granted)
    if (typeof window.enableAnalyticsConsent === "function") {
      console.log("[ConsentBanner] Triggering window.enableAnalyticsConsent()");
      window.enableAnalyticsConsent();
    } else {
      // Fallback por seguridad si la función no existe
      console.warn(
        "[ConsentBanner] Helper function not found, trying manual update"
      );
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          ad_storage: "granted",
          ad_user_data: "granted",
          ad_personalization: "granted",
          analytics_storage: "granted",
        });
      }
    }

    // 2. Enable HubSpot tracking
    try {
      window._hsq = window._hsq || [];
      window._hsq.push(["doNotTrack", { track: true }]);
      window._hsq.push(["setPath", window.location.pathname]);
      window._hsq.push(["trackPageView"]);
    } catch (error) {
      console.warn("HubSpot consent error:", error);
    }

    // 3. Store consent choice
    safeLocalStorage.setItem("lmk_consent", "accepted");
    safeLocalStorage.setItem("lmk_consent_date", new Date().toISOString());

    hideBanner();
  };

  const handleReject = () => {
    console.log("[ConsentBanner] User rejected");

    // Store consent choice
    safeLocalStorage.setItem("lmk_consent", "denied");
    safeLocalStorage.setItem("lmk_consent_date", new Date().toISOString());

    hideBanner();
  };

  const hideBanner = () => {
    setIsVisible(false);
    iosScrollLock.unlock();
    setTimeout(() => setShowBanner(false), 300);
  };

  const showPreferences = () => {
    safeLocalStorage.removeItem("lmk_consent");
    setShowBanner(true);
    setTimeout(() => setIsVisible(true), 100);
  };

  const isMobile = () => {
    return window.innerWidth <= 768;
  };

  const handleBackdropClick = () => {
    if (!isMobile()) {
      hideBanner();
    }
  };

  useEffect(() => {
    window.showConsentPreferences = showPreferences;
  }, []);

  if (!showBanner) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`consent-backdrop ${isVisible ? "visible" : ""}`}
        onClick={handleBackdropClick}
        aria-hidden="true"
      />

      {/* Banner */}
      <div
        className={`consent-banner ${isVisible ? "visible" : ""}`}
        role="dialog"
        aria-labelledby="consent-title"
        aria-describedby="consent-description"
        aria-modal="true"
      >
        <div className="consent-content">
          <div className="consent-header">
            <h3 id="consent-title" className="consent-title" tabIndex="-1">
              🍪 Configuración de Cookies
            </h3>
          </div>

          <div className="consent-body">
            <p id="consent-description" className="consent-text">
              Usamos cookies para mejorar tu experiencia, analizar el tráfico y
              personalizar contenido. Puedes elegir qué tipos de cookies
              permitir.
            </p>

            <div className="consent-details">
              <div className="consent-category">
                <strong>Esenciales:</strong> Necesarias para el funcionamiento
                del sitio. (Siempre activas)
              </div>
              <div className="consent-category">
                <strong>Analíticas:</strong> Google Analytics para entender cómo
                usas el sitio.
              </div>
              <div className="consent-category">
                <strong>Marketing:</strong> HubSpot y AdSense para personalizar
                contenido y mejorar servicios.
              </div>
            </div>
          </div>

          <div className="consent-actions">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="consent-btn consent-btn-accept"
              autoFocus
            >
              Aceptar todo
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="consent-btn consent-btn-reject"
            >
              Solo esenciales
            </button>
          </div>

          <div className="consent-footer">
            <a
              href="/privacy-policy"
              className="consent-link"
              target="_blank" // Mantén _blank si la política es una página pesada, o quítalo si es interna rápida
              rel="noopener noreferrer"
            >
              Política de Privacidad
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConsentBanner;
