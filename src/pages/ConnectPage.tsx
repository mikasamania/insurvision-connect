import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const SUPABASE_URL = 'https://thejnigrwckubwdhsbwh.supabase.co'
const OAUTH_START_URL = `${SUPABASE_URL}/functions/v1/vision-oauth-start`

interface Provider {
  id: string
  name: string
  description: string
  enabled: boolean
  recommended?: boolean
  color: string
}

const PROVIDERS: Provider[] = [
  { id: 'insurcrm', name: 'Polarnex CRM', description: 'Direkte Anbindung — keine Konfiguration nötig', enabled: true, recommended: true, color: '#22c55e' },
  { id: 'hubspot', name: 'HubSpot', description: 'CRM für Vertrieb & Marketing', enabled: true, color: '#ff7a59' },
  { id: 'zoho', name: 'Zoho CRM', description: 'Cloud CRM Suite', enabled: true, color: '#e42527' },
  { id: 'salesforce', name: 'Salesforce', description: 'Enterprise CRM', enabled: false, color: '#00a1e0' },
  { id: 'pipedrive', name: 'Pipedrive', description: 'Sales Pipeline CRM', enabled: false, color: '#017737' },
]

export default function ConnectPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState<string | null>(null)
  const navigate = useNavigate()

  async function handleConnect(provider: Provider) {
    if (!provider.enabled) return
    if (!email || !email.includes('@')) {
      alert('Bitte geben Sie Ihre E-Mail-Adresse ein.')
      return
    }

    setLoading(provider.id)

    if (provider.id === 'insurcrm') {
      // InsurCRM: direct — would use Supabase Auth in production
      // For now redirect to success with placeholder
      navigate('/connect/success?provider=insurcrm&setup=true')
      return
    }

    // External CRMs: OAuth flow
    try {
      const res = await fetch(OAUTH_START_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: provider.id, email }),
      })
      const data = await res.json()
      if (data.auth_url) {
        window.location.href = data.auth_url
      } else {
        navigate(`/connect/error?error=${data.error || 'unknown'}`)
      }
    } catch (err) {
      navigate('/connect/error?error=network_error')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <span className="text-2xl font-bold text-white">Polarnex Vision</span>
          </div>
          <p className="text-slate-400 text-sm">
            Verbinde dein CRM mit deiner Even G2 Brille
          </p>
        </div>

        {/* Email input */}
        <div className="mb-6">
          <input
            type="email"
            placeholder="deine@email.de"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-navy-card border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
          />
        </div>

        {/* Provider cards */}
        <div className="space-y-3">
          {PROVIDERS.map((provider, i) => (
            <motion.button
              key={provider.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => handleConnect(provider)}
              disabled={!provider.enabled || loading !== null}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                provider.enabled
                  ? 'bg-navy-card border-slate-700 hover:border-slate-500 hover:bg-navy-light cursor-pointer'
                  : 'bg-navy-card/50 border-slate-800 opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: provider.color + '20', color: provider.color }}
                >
                  {provider.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white">{provider.name}</span>
                    {provider.recommended && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
                        Empfohlen
                      </span>
                    )}
                    {!provider.enabled && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700 text-slate-400">
                        Bald
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{provider.description}</p>
                </div>
                {loading === provider.id ? (
                  <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                ) : provider.enabled ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                ) : null}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-slate-600 text-xs mt-8">
          Powered by Polarnex
        </p>
      </motion.div>
    </div>
  )
}
