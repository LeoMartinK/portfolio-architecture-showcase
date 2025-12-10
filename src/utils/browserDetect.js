/**
 * BROWSER DETECTION & iOS PRIVACY WORKAROUNDS
 * Prepara el sitio para futuros sistemas de privacidad (iOS 26+, Safari ITP, etc.)
 */

// Detectar iOS y su versión
export const detectiOS = () => {
  const ua = navigator.userAgent
  const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream
  
  if (!isIOS) return { isIOS: false, version: null, isSafari: false }
  
  // Detectar versión de iOS
  const match = ua.match(/OS (\d+)_(\d+)_?(\d+)?/)
  const majorVersion = match ? parseInt(match[1], 10) : null
  const minorVersion = match ? parseInt(match[2], 10) : null
  
  // Detectar Safari (no Chrome/Firefox en iOS)
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|OPiOS/.test(ua)
  
  return {
    isIOS: true,
    version: majorVersion,
    minorVersion,
    fullVersion: `${majorVersion}.${minorVersion}`,
    isSafari,
    needsModernPrivacyFixes: majorVersion >= 26 // iOS 26+ tiene restricciones nuevas
  }
}

// Detectar características de privacidad del navegador
export const detectPrivacyFeatures = () => {
  const ios = detectiOS()
  
  return {
    ...ios,
    hasITP: ios.isIOS && ios.version >= 11, // Intelligent Tracking Prevention
    hasPrivateRelay: ios.version >= 15,
    hasAdvancedTracking: ios.version >= 26, // Nuevas restricciones iOS 26+
    supportsBackdropFilter: CSS.supports('backdrop-filter', 'blur(10px)'),
    supportsPositionSticky: CSS.supports('position', 'sticky'),
  }
}

// iOS 26+ Scroll Lock Fix (alternativo a overflow:hidden)
export const iosScrollLock = {
  _scrollPosition: 0,
  _isLocked: false,
  
  lock() {
    if (this._isLocked) return
    
    const ios = detectiOS()
    
    // iOS 26+ necesita enfoque diferente
    if (ios.needsModernPrivacyFixes && ios.isSafari) {
      // Guardar posición actual
      this._scrollPosition = window.pageYOffset || document.documentElement.scrollTop
      
      // Método iOS 26+: position fixed en body
      document.body.style.position = 'fixed'
      document.body.style.top = `-${this._scrollPosition}px`
      document.body.style.width = '100%'
      document.body.style.overflowY = 'scroll' // Mantener scrollbar space
      
      // Prevenir touch-move en backdrop
      document.body.style.touchAction = 'none'
      document.body.style.webkitOverflowScrolling = 'auto'
    } else {
      // Método clásico para otros navegadores
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
      document.body.style.touchAction = 'none'
    }
    
    this._isLocked = true
  },
  
  unlock() {
    if (!this._isLocked) return
    
    const ios = detectiOS()
    
    if (ios.needsModernPrivacyFixes && ios.isSafari) {
      // Restaurar iOS 26+
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflowY = ''
      document.body.style.touchAction = ''
      document.body.style.webkitOverflowScrolling = ''
      
      // Restaurar scroll position
      window.scrollTo(0, this._scrollPosition)
    } else {
      // Restaurar método clásico
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
    
    this._isLocked = false
  },
  
  isLocked() {
    return this._isLocked
  }
}

// Aplicar class helpers para CSS específico de iOS
export const applyiOSClasses = () => {
  const ios = detectiOS()
  const root = document.documentElement
  
  if (ios.isIOS) {
    root.classList.add('is-ios')
    root.classList.add(`ios-${ios.version}`)
    
    if (ios.isSafari) {
      root.classList.add('is-safari')
    }
    
    if (ios.needsModernPrivacyFixes) {
      root.classList.add('ios-modern-privacy') // iOS 26+
    }
  }
  
  // Detectar Private Relay activo (reduce fingerprinting)
  if (navigator.connection && navigator.connection.saveData) {
    root.classList.add('data-saver-mode')
  }
}

// Prevenir comportamiento por defecto de scroll en iOS cuando modal abierto
export const preventIOSScroll = (element) => {
  if (!element) return
  
  const ios = detectiOS()
  if (!ios.isIOS) return
  
  element.addEventListener('touchmove', (e) => {
    // Solo permitir scroll dentro del elemento modal
    const target = e.target
    const scrollable = target.closest('.consent-content, [data-scroll-lock-ignore]')
    
    if (!scrollable) {
      e.preventDefault()
    }
  }, { passive: false })
}

// Detectar si hay bloqueadores de tracking activos
export const detectTrackingBlockers = async () => {
  try {
    // Intentar cargar un pixel de tracking común
    const testPixel = new Image()
    testPixel.src = 'https://www.google-analytics.com/collect?v=1&t=pageview&tid=UA-000000-01'
    
    return new Promise((resolve) => {
      testPixel.onerror = () => resolve({ blocked: true })
      testPixel.onload = () => resolve({ blocked: false })
      setTimeout(() => resolve({ blocked: true, timeout: true }), 2000)
    })
  } catch {
    return { blocked: true, error: true }
  }
}

// Futureproof: Preparar para nuevos sistemas de privacidad
export const futurePrivacyCheck = () => {
  const features = detectPrivacyFeatures()
  
  return {
    ...features,
    // Chrome Privacy Sandbox
    hasPrivacySandbox: 'browsingTopics' in document,
    // Global Privacy Control
    hasGPC: navigator.globalPrivacyControl === true,
    // Do Not Track
    hasDNT: navigator.doNotTrack === '1',
    // Nuevas APIs de privacidad
    hasStorageAccess: 'requestStorageAccess' in document,
    // Advertencias para desarrolladores
    warnings: []
  }
}
