/* Kontaktformular (Cloudflare Pages Function): POST /api/kontakt
 *
 * Schickt die Anfrage per Resend an hello@innovation.today und speichert nichts.
 * Antworten geht direkt an die anfragende Person (reply_to).
 *
 * Bewusst KEINE Bestätigungsmail an die eingegebene Adresse: Sonst könnte jeder über
 * das Formular Mails von innovation.today an fremde Postfächer auslösen.
 *
 * Bot-Schutz ohne Drittanbieter: Herkunftsprüfung, Honigtopf-Feld `website`, Mindestzeit
 * zum Ausfüllen. Bots bekommen eine Erfolgsantwort, damit sie nicht nachbessern.
 *
 * Variable im Pages-Projekt: RESEND_API_KEY (Preview und Production getrennt setzen). */

const ABSENDER = 'innovation.today Website <kontakt@innovation.today>'
const EMPFAENGER = 'hello@innovation.today'
const MAX_BYTES = 20000
const MIN_AUSFUELLZEIT_MS = 3000

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

/** Einzeilige Felder: Steuerzeichen und Umbrüche raus, damit nichts in Kopfzeilen rutscht. */
function zeile(wert, max) {
  if (typeof wert !== 'string') return ''
  return wert.replace(/[\x00-\x1f\x7f\u2028\u2029]+/g, ' ').trim().slice(0, max)
}

function absatz(wert, max) {
  if (typeof wert !== 'string') return ''
  return wert.replace(/\r\n?/g, '\n').replace(/[\x00-\x09\x0b-\x1f\x7f]/g, ' ').trim().slice(0, max)
}

export function pruefe(daten) {
  const felder = {
    name: zeile(daten.name, 120),
    firma: zeile(daten.firma, 160),
    email: zeile(daten.email, 254),
    nachricht: absatz(daten.nachricht, 4000),
    seite: zeile(daten.seite, 200),
    sprache: ['de', 'en', 'fr', 'es'].includes(daten.sprache) ? daten.sprache : 'de',
  }
  const fehler = {}
  if (felder.name.length < 2) fehler.name = 'Bitte geben Sie Ihren Namen an.'
  if (!/^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[a-z0-9-]{2,}$/i.test(felder.email)) fehler.email = 'Bitte prüfen Sie die E-Mail-Adresse.'
  if (felder.nachricht.length < 10) fehler.nachricht = 'Bitte schreiben Sie kurz, worum es geht.'
  return { felder, fehler }
}

export async function onRequestPost({ request, env }) {
  const herkunft = request.headers.get('Origin')
  if (herkunft !== new URL(request.url).origin) return json({ ok: false, grund: 'herkunft' }, 403)
  if (!(request.headers.get('Content-Type') || '').includes('application/json')) return json({ ok: false, grund: 'format' }, 415)

  let daten
  try {
    const roh = await request.text()
    if (roh.length > MAX_BYTES) return json({ ok: false, grund: 'zu_gross' }, 413)
    daten = JSON.parse(roh)
  } catch {
    return json({ ok: false, grund: 'format' }, 400)
  }
  if (!daten || typeof daten !== 'object' || Array.isArray(daten)) return json({ ok: false, grund: 'format' }, 400)

  const dauer = Number(daten.dauer)
  if (daten.website || !Number.isFinite(dauer) || dauer < MIN_AUSFUELLZEIT_MS) {
    console.log('Kontakt: als Bot verworfen')
    return json({ ok: true })
  }

  const { felder, fehler } = pruefe(daten)
  if (Object.keys(fehler).length) return json({ ok: false, grund: 'eingabe', fehler }, 422)

  if (!env.RESEND_API_KEY) {
    console.error('Kontakt: RESEND_API_KEY fehlt')
    return json({ ok: false, grund: 'versand' }, 503)
  }

  const text = [
    `Name:    ${felder.name}`,
    `Firma:   ${felder.firma || '(keine Angabe)'}`,
    `E-Mail:  ${felder.email}`,
    `Seite:   ${felder.seite || '(unbekannt)'}`,
    `Sprache: ${felder.sprache}`,
    '',
    felder.nachricht,
    '',
    '--',
    'Über das Kontaktformular gesendet. „Antworten“ geht direkt an die anfragende Person.',
  ].join('\n')

  try {
    const antwort = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: ABSENDER,
        to: [EMPFAENGER],
        reply_to: felder.email,
        subject: `Website-Anfrage: ${felder.firma || felder.name}`,
        text,
      }),
      signal: AbortSignal.timeout(15000),
    })
    const ergebnis = await antwort.json().catch(() => null)
    // Erfolg nur mit Mail-ID: Resend meldet Fehler sonst leicht unbemerkt.
    if (!antwort.ok || !ergebnis?.id) {
      console.error('Kontakt: Resend lehnte ab', antwort.status, ergebnis?.name || '')
      return json({ ok: false, grund: 'versand' }, 502)
    }
    return json({ ok: true })
  } catch (e) {
    console.error('Kontakt: Resend nicht erreichbar', e?.name || '')
    return json({ ok: false, grund: 'versand' }, 502)
  }
}
