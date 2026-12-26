import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { VISION_NAME } from '../config/brand'

const ERROR_MESSAGES: Record<string, string> = {
  invalid_state: 'Die Sitzung ist abgelaufen. Bitte versuchen Sie es erneut.',
  token_exchange_failed: 'Die Verbindung zum CRM konnte nicht hergestellt werden.',
  access_denied: `Der Zugriff wurde verweigert. Bitte erlauben Sie ${VISION_NAME} den Zugriff.`,
  save_failed: 'Technischer Fehler. Bitte versuchen Sie es später erneut.',
  missing_params: 'Fehlende Parameter. Bitte starten Sie den Vorgang erneut.',
  unknown_provider: 'Unbekannter CRM-Provider.',
  network_error: 'Netzwerkfehler. Bitte prüfen Sie Ihre Internetverbindung.',
}

export default function ErrorPage() {
  const [params] = useSearchParams()
  const errorCode = params.get('error') || 'unknown'
  const message = ERROR_MESSAGES[errorCode] || `Unbekannter Fehler: ${errorCode}`

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20 mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        </div>
        <h1 className="text-xl font-bold text-white mb-2">Verbindung fehlgeschlagen</h1>
        <p className="text-slate-400 text-sm mb-8">{message}</p>
        <Link
          to="/connect"
          className="inline-block px-6 py-3 rounded-xl bg-accent text-navy font-medium hover:bg-accent/90 transition"
        >
          Erneut versuchen
        </Link>
      </motion.div>
    </div>
  )
}
