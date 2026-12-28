import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const quelle = readFileSync(new URL('../functions/api/kontakt.js', import.meta.url), 'utf8')
const { onRequestPost } = await import(`data:text/javascript;base64,${Buffer.from(quelle).toString('base64')}`)

const gut = { name: 'Erika Muster', firma: 'Muster GmbH', email: 'erika@example.com', nachricht: 'Bitte um ein Angebot.\nDanke', dauer: 9000, seite: '/blog/x/', website: '' }
let mails, antwort
beforeEach(() => {
  mails = []
  antwort = () => Response.json({ id: 'm1' })
  globalThis.fetch = async (url, o) => { mails.push({ url, body: JSON.parse(o.body) }); return antwort() }
})
const sende = (daten, { origin = 'https://www.innovation.today', typ = 'application/json', env = { RESEND_API_KEY: 'x' } } = {}) =>
  onRequestPost({ env, request: new Request('https://www.innovation.today/api/kontakt', {
    method: 'POST', headers: { ...(origin ? { Origin: origin } : {}), 'Content-Type': typ }, body: typeof daten === 'string' ? daten : JSON.stringify(daten) }) })

test('gültige Anfrage geht an uns, Antwort an die Person', async () => {
  const r = await sende(gut)
  assert.equal(r.status, 200)
  assert.deepEqual(mails[0].body.to, ['hello@innovation.today'])
  assert.equal(mails[0].body.reply_to, 'erika@example.com')
  assert.match(mails[0].body.text, /Bitte um ein Angebot\.\nDanke/)
})
test('fremde oder fehlende Herkunft wird abgewiesen', async () => {
  assert.equal((await sende(gut, { origin: 'https://boese.example' })).status, 403)
  assert.equal((await sende(gut, { origin: null })).status, 403)
  assert.equal(mails.length, 0)
})
test('Honigtopf und zu schnelles Absenden verschicken nichts', async () => {
  for (const d of [{ website: 'x' }, { dauer: 200 }, { dauer: undefined }]) assert.equal((await sende({ ...gut, ...d })).status, 200)
  assert.equal(mails.length, 0)
})
test('leere und falsche Eingaben ergeben Feldfehler', async () => {
  const r = await sende({ dauer: 9000 })
  assert.equal(r.status, 422)
  assert.deepEqual(Object.keys((await r.json()).fehler), ['name', 'email', 'nachricht'])
  assert.equal((await sende({ ...gut, email: 'a@b.de, c@d.de' })).status, 422)
  assert.equal(mails.length, 0)
})
test('Umbrüche im Firmennamen gelangen nicht in den Betreff', async () => {
  await sende({ ...gut, firma: 'A\r\nBcc: x@y.de' })
  assert.doesNotMatch(mails[0].body.subject, /[\r\n]/)
})
test('kaputte und zu große Daten', async () => {
  assert.equal((await sende('{')).status, 400)
  assert.equal((await sende('null')).status, 400)
  assert.equal((await sende({ ...gut, nachricht: 'x'.repeat(30000) })).status, 413)
  assert.equal((await sende(gut, { typ: 'text/plain' })).status, 415)
})
test('Versandfehler wird nie als Erfolg gemeldet', async () => {
  antwort = () => Response.json({ name: 'validation_error' }, { status: 403 })
  assert.equal((await sende(gut)).status, 502)
  antwort = () => Response.json({})
  assert.equal((await sende(gut)).status, 502)
  assert.equal((await sende(gut, { env: {} })).status, 503)
})
