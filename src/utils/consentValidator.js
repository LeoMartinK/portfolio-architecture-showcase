// Validar si el usuario ya aceptó el consentimiento de privacidad
export const getConsentStatus = () => {
  try {
    const consent = localStorage.getItem('lmk_consent')
    return consent === 'accepted'
  } catch (e) {
    console.warn('[consentValidator] Cannot access localStorage:', e)
    return false
  }
}

// Obtener fecha del consentimiento
export const getConsentDate = () => {
  try {
    return localStorage.getItem('lmk_consent_date')
  } catch (e) {
    console.warn('[consentValidator] Cannot access consent date:', e)
    return null
  }
}

// Mostrar banner de consentimiento si no fue aceptado
export const showConsentBannerIfNeeded = () => {
  if (typeof window !== 'undefined' && window.showConsentPreferences) {
    const hasConsent = getConsentStatus()
    if (!hasConsent) {
      console.log('[consentValidator] Showing consent banner')
      window.showConsentPreferences()
    }
  }
}

// Validar que el usuario aceptó privacidad antes de enviar formulario
export const validateFormConsent = () => {
  return getConsentStatus() === true
}
