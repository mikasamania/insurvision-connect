import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as brand from '../src/config/brand.ts'

const lies = (pfad: string) => readFileSync(new URL(`../${pfad}`, import.meta.url), 'utf8')
const SEITEN = ['src/pages/ConnectPage.tsx', 'src/pages/SuccessPage.tsx', 'src/pages/ErrorPage.tsx']

test('sichtbare Produktnamen kommen aus einer Stelle', () => {
  assert.equal(brand.PRODUCT_NAME, 'Polarnex Vision Connect')
  assert.equal(brand.VISION_NAME, 'Polarnex Vision')
  assert.equal(brand.CRM_NAME, 'Polarnex CRM')
  assert.equal(brand.COMPANY_NAME, 'Polarnex GmbH')
})

test('Seitentitel, Sprache und Favicon sind Polarnex', () => {
  const html = lies('index.html')
  assert.match(html, new RegExp(`<title>${brand.PRODUCT_NAME}</title>`))
  assert.match(html, /<html lang="de">/)
  assert.match(lies('public/favicon.svg'), /aria-label="polarnex"/)
})

test('sichtbare Texte nennen keine alten Insur-Namen mehr', () => {
  for (const datei of [...SEITEN, 'index.html']) {
    // Einzige Ausnahme: Hinweis auf den Even-Hub-Eintrag, solange er noch „InsurVision“ heißt.
    const text = lies(datei).replace('(vormals InsurVision)', '')
    assert.doesNotMatch(text, /InsurVision|InsurCRM|Insur360/, datei)
  }
})

// Wächter: Endpunkte, Provider-IDs, Query-Parameter, QR-Inhalt und Routen sind vor und nach
// dem Rebranding gleich. Die Tests schlagen nur bei versehentlicher Änderung an.
test('OAuth-Start und Provider-IDs bleiben unverändert', () => {
  const quelle = lies('src/pages/ConnectPage.tsx')
  assert.match(quelle, /const SUPABASE_URL = 'https:\/\/thejnigrwckubwdhsbwh\.supabase\.co'/)
  assert.match(quelle, /const OAUTH_START_URL = `\$\{SUPABASE_URL\}\/functions\/v1\/vision-oauth-start`/)
  assert.match(quelle, /body: JSON\.stringify\(\{ provider: provider\.id, email \}\)/)
  for (const id of ['insurcrm', 'hubspot', 'zoho', 'salesforce', 'pipedrive']) {
    assert.ok(quelle.includes(`id: '${id}'`), id)
  }
  // Der CRM-Direktweg führt seit dem Rebranding zum Hinweis im CRM statt zur Erfolgsseite ohne Key (tests/crm-weg.test.ts).
  assert.ok(quelle.includes("weg.art === 'crm-hinweis'"))
  assert.ok(quelle.includes('window.location.href = data.auth_url'))
})

test('QR-Inhalt, API-Basis und Query-Parameter bleiben unverändert', () => {
  const quelle = lies('src/pages/SuccessPage.tsx')
  assert.match(quelle, /const API_URL = 'https:\/\/thejnigrwckubwdhsbwh\.supabase\.co\/functions\/v1\/insurvision-api'/)
  assert.match(quelle, /JSON\.stringify\(\{\s*key: apiKey,\s*url: API_URL,\s*\}\)/)
  assert.ok(quelle.includes("params.get('api_key')"))
  assert.ok(quelle.includes("params.get('provider')"))
  assert.ok(lies('src/pages/ErrorPage.tsx').includes("params.get('error')"))
})

test('Routen, Rewrites und Paketname bleiben unverändert', () => {
  const app = lies('src/App.tsx')
  for (const pfad of ['"/connect"', '"/connect/success"', '"/connect/error"']) {
    assert.ok(app.includes(`path=${pfad}`), pfad)
  }
  assert.deepEqual(JSON.parse(lies('vercel.json')), { rewrites: [{ source: '/(.*)', destination: '/' }] })
  assert.equal(JSON.parse(lies('package.json')).name, 'insurvision-connect')
})
