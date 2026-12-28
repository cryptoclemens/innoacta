# Kontaktformular

Live seit 28.12.2026 (PR #17, #18).

| Seite | Sprachen | Besonderheit |
|---|---|---|
| `/contact/` | DE, EN, FR, ES | ohne Terminlink (eigene Karte darunter), ohne Beispieltext |
| `/ki-sicherheit/` | DE, EN, FR, ES | ersetzt den Knopf „Erstgespräch vereinbaren“ am Seitenende |
| `/blog/penetrationstest-kmu-ki-angriffe/` | fest DE (`sprache="de"`) | eigener Beispieltext |

## Ablauf

`KontaktFormular.tsx` → `POST /api/kontakt` (`functions/api/kontakt.js`, Cloudflare Pages Function)
→ Resend → `hello@innovation.today`. Absender ist `kontakt@innovation.today`, `reply_to` die anfragende
Person. Die Website speichert nichts. Die Mail nennt Seite und Sprache.

## Entscheidungen

- **Keine Eingangsbestätigung** an die eingegebene Adresse: Sonst könnten Fremde über das Formular Mails
  in unserem Namen an beliebige Postfächer auslösen.
- **Kein Bestätigungshaken**, nur ein Hinweis mit Link zur Datenschutzerklärung (dort Abschnitt 4).
- **Bot-Schutz ohne Drittanbieter:** Herkunftsprüfung, unsichtbares Feld `website`, mindestens 3 Sekunden
  Ausfüllzeit. Verworfene Einsendungen bekommen eine Erfolgsantwort. Es gibt keine Mengenbegrenzung; kommt
  Spam durch, wäre Cloudflare Turnstile der nächste Schritt (dann CSP und Datenschutzerklärung anpassen).
- **Erfolg nur mit Mail-ID von Resend.** Alles andere zeigt eine Fehlermeldung mit Mailadresse, die
  Eingaben bleiben stehen.

## Betrieb

- `RESEND_API_KEY` steht als Geheimnis im Pages-Projekt `vencly`, getrennt für Preview und Production.
  Neue Werte wirken erst nach einem neuen Deployment.
- Tests: `node --test scripts/kontakt.test.mjs`
- Auf einer weiteren Seite einbauen: `<KontaktFormular />`. Optionen: `platzhalter`, `sprache`, `mitTermin`.
  Texte: `kontaktFormular` in `src/lib/i18n-pages.ts`.
- Vorschau: `npm run build`, dann `wrangler pages deploy out --project-name=vencly --branch=<name>`
  → `https://<name>.vencly.pages.dev` (noindex, verschickt echte Mails).
