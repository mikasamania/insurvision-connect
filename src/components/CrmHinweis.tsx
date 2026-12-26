import { CRM_NAME, VISION_NAME } from '../config/brand'
import { CRM_EINSTELLUNG_URL, CRM_MENUE_BISHER, CRM_MENUE_PFAD } from '../config/crm-weg'

export function CrmHinweis() {
  return (
    <div role="status" className="bg-navy-card rounded-2xl border border-slate-700 p-5 text-left">
      <h2 className="text-white font-semibold mb-2">{CRM_NAME}: QR-Code im CRM erzeugen</h2>
      <p className="text-slate-300 text-sm mb-3">
        Für {CRM_NAME} ist hier keine Anmeldung nötig. Den API-Key und den QR-Code für {VISION_NAME} erzeugen Sie im CRM
        unter {CRM_MENUE_PFAD} (bisher „{CRM_MENUE_BISHER}“) und scannen ihn in der Brillen-App.
      </p>
      <a href={CRM_EINSTELLUNG_URL} target="_blank" rel="noreferrer" className="text-accent hover:underline text-sm font-medium">
        Einstellungen in {CRM_NAME} öffnen
      </a>
    </div>
  )
}
