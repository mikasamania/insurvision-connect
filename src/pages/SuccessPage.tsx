import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { motion } from 'framer-motion'
import { CRM_NAME, VISION_NAME } from '../config/brand'
import { CrmHinweis } from '../components/CrmHinweis'
import { CRM_PROVIDER_ID } from '../config/crm-weg'

const API_URL = 'https://thejnigrwckubwdhsbwh.supabase.co/functions/v1/insurvision-api'

export default function SuccessPage() {
  const [params] = useSearchParams()
  const apiKey = params.get('api_key') || ''
  const provider = params.get('provider') || 'unknown'
  const [showKey, setShowKey] = useState(false)
  const [copied, setCopied] = useState(false)

  const providerName = provider === 'insurcrm' ? CRM_NAME
    : provider.charAt(0).toUpperCase() + provider.slice(1) + ' CRM'

  const qrValue = useMemo(() => JSON.stringify({
    key: apiKey,
    url: API_URL,
  }), [apiKey])

  const maskedKey = apiKey ? `****...${apiKey.slice(-8)}` : 'Kein Key'

  async function copyKey() {
    try {
      await navigator.clipboard.writeText(apiKey)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Zwischenablage nicht verfügbar: Key bleibt über „Anzeigen“ lesbar.
    }
  }

  // Alte Lesezeichen auf /connect/success?provider=insurcrm&setup=true führen zum Weg im CRM statt zum Fehler.
  if (!apiKey && provider === CRM_PROVIDER_ID) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <CrmHinweis />
          <p className="text-center mt-4">
            <Link to="/connect" className="text-accent hover:underline text-sm">Zurück zur Verbindung</Link>
          </p>
        </div>
      </div>
    )
  }

  if (!apiKey) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-slate-400 mb-4">Kein API-Key vorhanden.</p>
          <Link to="/connect" className="text-accent hover:underline">Zurück zur Verbindung</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Success header */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </motion.div>
          <h1 className="text-xl font-bold text-white">Verbindung hergestellt</h1>
          <p className="text-slate-400 text-sm mt-1">
            {providerName} wurde erfolgreich verbunden
          </p>
        </div>

        {/* QR Code card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-navy-card rounded-2xl border border-slate-700 p-6 mb-6"
        >
          <div className="flex justify-center mb-4">
            <div className="bg-white p-4 rounded-xl">
              <QRCodeSVG value={qrValue} size={200} level="M" />
            </div>
          </div>
          <p className="text-center text-slate-400 text-sm">
            Scannen Sie diesen Code in der Even Hub App
          </p>
        </motion.div>

        {/* API Key display */}
        <div className="bg-navy-card rounded-xl border border-slate-700 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 mb-1">API-Key</p>
              <p className="font-mono text-sm text-white">
                {showKey ? apiKey : maskedKey}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowKey(!showKey)}
                className="px-3 py-1.5 text-xs rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition"
              >
                {showKey ? 'Verbergen' : 'Anzeigen'}
              </button>
              <button
                onClick={copyKey}
                className="px-3 py-1.5 text-xs rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition"
              >
                {copied ? 'Kopiert!' : 'Kopieren'}
              </button>
            </div>
          </div>
        </div>

        {/* Setup steps */}
        <div className="bg-navy-card rounded-xl border border-slate-700 p-4 mb-6">
          <h3 className="text-sm font-medium text-white mb-3">Einrichtung</h3>
          <ol className="space-y-2 text-sm text-slate-400">
            <li className="flex gap-2">
              <span className="text-accent font-medium">1.</span>
              Even Realities App öffnen
            </li>
            <li className="flex gap-2">
              <span className="text-accent font-medium">2.</span>
              Even Hub → {VISION_NAME} (vormals InsurVision) installieren
            </li>
            <li className="flex gap-2">
              <span className="text-accent font-medium">3.</span>
              Settings → QR-Code scannen
            </li>
            <li className="flex gap-2">
              <span className="text-accent font-medium">4.</span>
              Fertig! Ihre Termine erscheinen auf der Brille
            </li>
          </ol>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link
            to="/connect"
            className="flex-1 text-center py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-navy-card transition text-sm"
          >
            Weitere Verbindung
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
