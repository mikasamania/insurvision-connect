import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CRM_EINSTELLUNG_URL, CRM_PROVIDER_ID, verbindungsweg } from '../src/config/crm-weg.ts'

const lies = (pfad: string) => readFileSync(new URL(`../${pfad}`, import.meta.url), 'utf8')

test('Polarnex CRM führt zum Weg im CRM, auch ohne E-Mail, und nie zur Erfolgsseite ohne Key', () => {
  assert.equal(CRM_PROVIDER_ID, 'insurcrm')
  assert.deepEqual(verbindungsweg('insurcrm', true, ''), { art: 'crm-hinweis' })
  assert.deepEqual(verbindungsweg('insurcrm', true, 'a@b.de'), { art: 'crm-hinweis' })
  assert.doesNotMatch(lies('src/pages/ConnectPage.tsx'), /provider=insurcrm&setup=true/)
  assert.doesNotMatch(lies('src/pages/ConnectPage.tsx'), /keine Konfiguration nötig/)
})

test('HubSpot und Zoho bleiben beim OAuth-Weg mit E-Mail; gesperrte Anbieter tun nichts', () => {
  assert.deepEqual(verbindungsweg('hubspot', true, 'a@b.de'), { art: 'oauth' })
  assert.deepEqual(verbindungsweg('zoho', true, 'a@b.de'), { art: 'oauth' })
  assert.deepEqual(verbindungsweg('hubspot', true, ''), { art: 'email-fehlt' })
  assert.deepEqual(verbindungsweg('salesforce', false, 'a@b.de'), { art: 'gesperrt' })
  const seite = lies('src/pages/ConnectPage.tsx')
  assert.match(seite, /vision-oauth-start/)
  assert.match(seite, /JSON\.stringify\(\{ provider: provider\.id, email \}\)/)
})

test('Erfolgsseite: alter CRM-Link ohne Key zeigt den Weg im CRM; QR-Inhalt bleibt unverändert', () => {
  const seite = lies('src/pages/SuccessPage.tsx')
  assert.match(seite, /!apiKey && provider === CRM_PROVIDER_ID/)
  assert.match(seite, /key: apiKey,\n\s*url: API_URL,/)
  assert.match(seite, /functions\/v1\/insurvision-api'/)
  assert.equal(CRM_EINSTELLUNG_URL, 'https://app.insurcrm.de/settings/insurvision')
})
