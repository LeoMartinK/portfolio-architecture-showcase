// Region detection utility to decide whether to show local consent banner or rely on Google's CMP
export function isLikelyEEA() {
  try {
    // Heuristics: timezone and language
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    const lang = (navigator.language || '').toLowerCase()

    const eeaTimezones = [
      'Europe/','Atlantic/Canary','Atlantic/Faroe','Atlantic/Madeira'
    ]
    const eeaLangPrefixes = [
      'de','fr','it','es-es','pt-pt','nl','pl','sv','da','fi','cs','sk','sl','el','hu','ro','bg','hr','lt','lv','et','ga','mt'
    ]

    const inTZ = eeaTimezones.some(prefix => tz.startsWith(prefix))
    const inLang = eeaLangPrefixes.some(prefix => lang.startsWith(prefix))

    return inTZ || inLang
  } catch {
    return false
  }
}
