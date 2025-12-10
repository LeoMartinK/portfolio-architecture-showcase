import { useState, useEffect } from 'react'

const ConsentBanner = () => {
  const [showBanner, setShowBanner] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('lmk_consent')
    if (!consent) {
      setTimeout(() => {
        setShowBanner(true)
        setTimeout(() => setIsVisible(true), 100) // Fade in animation
      }, 2000) // Show banner after 2 seconds
    }
  }, [])

  const handleAcceptAll = () => {
    // Enable HubSpot tracking
    try {
      window._hsq = window._hsq || []
      window._hsq.push(['doNotTrack', { track: true }])
      window._hsq.push(['setPath', window.location.pathname])
      window._hsq.push(['trackPageView'])
    } catch (error) {
      console.warn('HubSpot consent error:', error)
    }

    // Enable Google Analytics + AdSense (Consent Mode v2)
    try {
      if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
          'ad_storage': 'granted',
          'ad_user_data': 'granted', 
          'ad_personalization': 'granted',
          'analytics_storage': 'granted'
        })
      }
    } catch (error) {
      console.warn('GA4 consent error:', error)
    }

    // Store consent choice
    localStorage.setItem('lmk_consent', 'accepted')
    localStorage.setItem('lmk_consent_date', new Date().toISOString())
    
    hideBanner()
  }

  const handleReject = () => {
    // Keep HubSpot tracking disabled (default)
    // Keep GA4/AdSense in denied mode (default)
    
    // Store consent choice
    localStorage.setItem('lmk_consent', 'denied')
    localStorage.setItem('lmk_consent_date', new Date().toISOString())
    
    hideBanner()
  }

  const hideBanner = () => {
    setIsVisible(false)
    setTimeout(() => setShowBanner(false), 300) // Wait for fade out
  }

  const showPreferences = () => {
    localStorage.removeItem('lmk_consent')
    setShowBanner(true)
    setTimeout(() => setIsVisible(true), 100)
  }

  // Expose global function to show banner again
  useEffect(() => {
    window.showConsentPreferences = showPreferences
  }, [])

  if (!showBanner) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`consent-backdrop ${isVisible ? 'visible' : ''}`}
        onClick={hideBanner}
        aria-hidden="true"
      />
      
      {/* Banner */}
      <div 
        className={`consent-banner ${isVisible ? 'visible' : ''}`}
        role="dialog"
        aria-labelledby="consent-title"
        aria-describedby="consent-description"
        aria-modal="true"
      >
        <div className="consent-content">
          <div className="consent-header">
            <h3 id="consent-title" className="consent-title">
              🍪 Configuración de Cookies
            </h3>
          </div>
          
          <div className="consent-body">
            <p id="consent-description" className="consent-text">
              Usamos cookies para mejorar tu experiencia, analizar el tráfico y personalizar contenido. 
              Puedes elegir qué tipos de cookies permitir.
            </p>
            
            <div className="consent-details">
              <div className="consent-category">
                <strong>Esenciales:</strong> Necesarias para el funcionamiento del sitio. (Siempre activas)
              </div>
              <div className="consent-category">
                <strong>Analíticas:</strong> Google Analytics para entender cómo usas el sitio.
              </div>
              <div className="consent-category">
                <strong>Marketing:</strong> HubSpot y AdSense para personalizar contenido y mejorar servicios.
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
              target="_blank"
              rel="noopener noreferrer"
            >
              Política de Privacidad
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

export default ConsentBanner
