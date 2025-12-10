/**
 * HubSpot Tracking Utilities
 * Cleaned version compliant with HubSpot Forms API v3
 */

export const getHubSpotTrackingCookie = () => {
  const cookieName = 'hubspotutk'
  const cookies = document.cookie.split(';')
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=')
    if (name === cookieName) {
      return decodeURIComponent(value)
    }
  }
  return null
}

export const getUserIP = async () => {
  const ipServices = [
    'https://api.ipify.org?format=json',
    'https://ipapi.co/json/',
    'https://api.myip.com'
  ]
  for (const service of ipServices) {
    try {
      const response = await fetch(service)
      if (!response.ok) continue
      const data = await response.json()
      if (data.ip) return data.ip
      if (data.query) return data.query
    } catch (error) {
      console.warn(`Failed to fetch IP from ${service}:`, error)
      continue
    }
  }
  return null
}

export const createHubSpotPayload = async (formData, options = {}) => {
  const {
    portalId = '46678221',
    formId = '4abb3faf-f218-4fa0-888c-92d359a5fc14'
  } = options

  const [userIP, hutk] = await Promise.all([
    getUserIP(),
    Promise.resolve(getHubSpotTrackingCookie())
  ])

  // PAYLOAD ESTRICTO: Solo lo que la API v3 permite en 'context'
  const payload = {
    fields: [
      { name: 'email', value: formData.email },
      { name: 'firstname', value: formData.firstName },
      { name: 'lastname', value: formData.lastName },
      { name: 'phone', value: formData.phone || '' },
      { name: 'other_contact_method', value: formData.otherContact || '' },
      { name: 'message', value: formData.message }
    ],
    context: {
      // Solo estos 4 campos son oficiales y seguros
      pageUri: window.location.href,
      pageName: document.title,
      ipAddress: userIP,
      hutk: hutk // Cookie de seguimiento si existe
    },
    legalConsentOptions: {
      consent: {
        consentToProcess: true,
        text: 'I agree to allow Leo Galeano to store and process my personal data.',
        communications: [
          {
            value: true,
            subscriptionTypeId: 999,
            text: 'I agree to receive marketing communications from Leo Galeano.'
          }
        ]
      }
    }
  }
  
  return payload
}

export const submitToHubSpot = async (formData, options = {}) => {
  const { maxRetries = 2, retryDelay = 1000 } = options
  const PORTAL_ID = '46678221'
  const FORM_ID = '4abb3faf-f218-4fa0-888c-92d359a5fc14'
  
  const payload = await createHubSpotPayload(formData, options)
  
  let lastError = null
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      )

      if (!response.ok) {
        const errorText = await response.text().catch(() => '')
        throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`)
      }

      const result = await response.json()
      console.log('Form submitted successfully:', result)
      return result

    } catch (error) {
      lastError = error
      console.warn(`Attempt ${attempt + 1} failed:`, error)
      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)))
      }
    }
  }
  throw lastError
}

export const trackFormEvent = (eventName, eventData = {}) => {
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, {
      event_category: 'Contact Form',
      event_label: 'Portfolio Contact',
      ...eventData
    })
  }
  console.log('Form event tracked:', { eventName, eventData })
}
