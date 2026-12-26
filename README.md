# Polarnex Vision Connect

Webseite, auf der Nutzer ihr CRM mit **Polarnex Vision** (Smart-Glasses-App für die
Even Realities G2) verbinden. Nach erfolgreicher Verbindung zeigt die Seite einen
QR-Code mit API-Key, den die Vision-App in ihren Einstellungen scannt.

> Produktname „Polarnex Vision Connect“ ist noch nicht bestätigt; er steht zentral in
> `src/config/brand.ts`.

## Routen

| Pfad | Zweck |
|---|---|
| `/connect` | CRM wählen (Polarnex CRM, HubSpot, Zoho; Salesforce/Pipedrive „Bald“) |
| `/connect/success?provider=…&api_key=…` | QR-Code `{"key","url"}` und API-Key |
| `/connect/error?error=…` | Fehlermeldung zum OAuth-Ablauf |

Externe CRMs starten den OAuth-Ablauf über die Edge Function `vision-oauth-start`.
Provider-ID `insurcrm`, Endpunkte, Query-Parameter und QR-Inhalt sind technische
Kennungen und bleiben beim Rebranding unverändert (`tests/branding.test.ts` hält sie fest).

## Entwicklung

```bash
npm ci
npm run dev      # http://localhost:5175/connect
npm test         # node --test
npm run lint
npm run build
```
