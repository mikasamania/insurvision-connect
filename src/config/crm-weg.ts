// Polarnex CRM (Provider-ID 'insurcrm') hat keinen OAuth-Weg: API-Key und QR-Code erzeugt das CRM selbst.
// Ziel-Host bleibt app.insurcrm.de, bis crm.polarnex.de als App-Host ausgeliefert ist (CRM 1.972.1 ff.).
export const CRM_PROVIDER_ID = 'insurcrm'
export const CRM_EINSTELLUNG_URL = 'https://app.insurcrm.de/settings/insurvision'
export const CRM_MENUE_PFAD = 'Einstellungen → Telefonie, Kalender, Geräte → Polarnex Vision (Smart Glasses)'
export const CRM_MENUE_BISHER = 'InsurVision (Smart Glasses)'

export type Verbindungsweg =
  | { art: 'crm-hinweis' }
  | { art: 'oauth' }
  | { art: 'gesperrt' }
  | { art: 'email-fehlt' }

/** Welcher Weg nach Klick auf eine Anbieterkachel gilt. Die E-Mail braucht nur der OAuth-Weg. */
export function verbindungsweg(providerId: string, aktiv: boolean, email: string): Verbindungsweg {
  if (!aktiv) return { art: 'gesperrt' }
  if (providerId === CRM_PROVIDER_ID) return { art: 'crm-hinweis' }
  if (!email || !email.includes('@')) return { art: 'email-fehlt' }
  return { art: 'oauth' }
}
