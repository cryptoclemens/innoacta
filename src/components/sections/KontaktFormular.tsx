'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { BOOKING_URL, SUPPORT_EMAIL } from '@/lib/brand'
import { track } from '@/lib/analytics'
import { pageTranslations } from '@/lib/i18n-pages'
import type { Locale } from '@/lib/i18n'
import { useLanguage } from '@/contexts/LanguageContext'

type Feld = 'name' | 'email' | 'nachricht'
type Status = 'bereit' | 'sendet' | 'gesendet' | 'fehler'
type Antwort = { ok?: boolean; fehler?: Partial<Record<Feld, string>> }
type Props = {
  platzhalter?: string
  /** Feste Sprache für Seiten, die es nur in einer Sprache gibt; sonst gilt die Sprachwahl. */
  sprache?: Locale
  /** Link zur Terminbuchung neben dem Sendeknopf. */
  mitTermin?: boolean
}

const feldKlasse =
  'w-full rounded-lg border border-gray-300 dark:border-white/25 bg-white/80 dark:bg-brand-night/60 px-4 py-2.5 text-base text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-teal dark:focus:ring-brand-mint'
const labelKlasse = 'block text-sm font-semibold text-gray-900 dark:text-white mb-1.5'

type Texte = (typeof pageTranslations)[Locale]['kontaktFormular']

function pruefe(d: Record<Feld, string>): Feld[] {
  const f: Feld[] = []
  if (d.name.trim().length < 2) f.push('name')
  if (!/^\S+@\S+\.\S{2,}$/.test(d.email.trim())) f.push('email')
  if (d.nachricht.trim().length < 10) f.push('nachricht')
  return f
}

const fehlerTexte = (t: Texte): Record<Feld, string> => ({ name: t.fehlerName, email: t.fehlerEmail, nachricht: t.fehlerNachricht })

/** Kontaktformular; der Versand läuft über functions/api/kontakt.js. */
export default function KontaktFormular({ platzhalter, sprache, mitTermin = true }: Props) {
  const { locale } = useLanguage()
  const spr = sprache ?? locale
  const tx = pageTranslations[spr].kontaktFormular
  const [status, setStatus] = useState<Status>('bereit')
  const [fehler, setFehler] = useState<Feld[]>([])
  const geladen = useRef(0)
  const meldung = useRef<HTMLDivElement>(null)

  useEffect(() => { geladen.current = Date.now() }, [])
  useEffect(() => { if (status === 'gesendet') meldung.current?.focus() }, [status])

  async function senden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sendet') return
    const formular = e.currentTarget
    const fd = new FormData(formular)
    const wert = (k: string) => String(fd.get(k) ?? '')

    const zeige = (f: Feld[]) => {
      setFehler(f)
      if (f.length) formular.querySelector<HTMLElement>(`[name="${f[0]}"]`)?.focus()
    }

    const gefunden = pruefe({ name: wert('name'), email: wert('email'), nachricht: wert('nachricht') })
    zeige(gefunden)
    if (gefunden.length) return

    setStatus('sendet')
    try {
      const res = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: wert('name'), firma: wert('firma'), email: wert('email'), nachricht: wert('nachricht'),
          website: wert('website'), dauer: Date.now() - geladen.current, seite: window.location.pathname, sprache: spr,
        }),
      })
      const antwort: Antwort = await res.json()
      if (res.ok && antwort.ok) {
        setStatus('gesendet')
        track('kontakt_gesendet')
      } else if (antwort.fehler) {
        setStatus('bereit')
        const gemeldet = antwort.fehler
        zeige((['name', 'email', 'nachricht'] as Feld[]).filter(k => gemeldet[k]))
      } else {
        setStatus('fehler')
      }
    } catch {
      setStatus('fehler')
    }
  }

  if (status === 'gesendet') {
    return (
      <div ref={meldung} tabIndex={-1} role="status" className="flex items-start gap-3 focus:outline-none">
        <CheckCircle2 size={22} className="text-brand-teal dark:text-brand-mint shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-gray-900 dark:text-white">{tx.dankeTitel}</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{tx.dankeText}</p>
        </div>
      </div>
    )
  }

  const fehlerText = (k: Feld) =>
    fehler.includes(k) ? <p id={`kontakt-${k}-fehler`} className="mt-1.5 text-sm text-red-700 dark:text-red-300">{fehlerTexte(tx)[k]}</p> : null
  const attribute = (k: Feld) => ({
    id: `kontakt-${k}`, name: k, required: true,
    'aria-invalid': fehler.includes(k) ? true : undefined,
    'aria-describedby': fehler.includes(k) ? `kontakt-${k}-fehler` : undefined,
  })

  return (
    <form onSubmit={senden} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="kontakt-name" className={labelKlasse}>{tx.name}</label>
          <input {...attribute('name')} type="text" autoComplete="name" maxLength={120} className={feldKlasse} />
          {fehlerText('name')}
        </div>
        <div>
          <label htmlFor="kontakt-firma" className={labelKlasse}>{tx.firma} <span className="font-normal">{tx.optional}</span></label>
          <input id="kontakt-firma" name="firma" type="text" autoComplete="organization" maxLength={160} className={feldKlasse} />
        </div>
      </div>
      <div>
        <label htmlFor="kontakt-email" className={labelKlasse}>{tx.email}</label>
        <input {...attribute('email')} type="email" autoComplete="email" maxLength={254} className={feldKlasse} />
        {fehlerText('email')}
      </div>
      <div>
        <label htmlFor="kontakt-nachricht" className={labelKlasse}>{tx.nachricht}</label>
        <textarea {...attribute('nachricht')} rows={4} maxLength={4000} placeholder={platzhalter ?? tx.platzhalter} className={`${feldKlasse} placeholder:text-gray-500 dark:placeholder:text-gray-400`} />
        {fehlerText('nachricht')}
      </div>
      {/* Honigtopf: für Menschen unsichtbar, Bots füllen ihn aus. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="kontakt-website">Website</label>
        <input id="kontakt-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'fehler' && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {tx.fehlgeschlagen}{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">{SUPPORT_EMAIL}</a>.
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sendet'}
          className="inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-night dark:bg-brand-mint dark:hover:bg-white text-white dark:text-brand-navy font-semibold px-6 py-3 rounded transition-colors disabled:opacity-60"
        >
          {status === 'sendet' ? tx.sendet : tx.senden} <ArrowRight size={16} />
        </button>
        {mitTermin && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-brand-teal dark:text-brand-mint hover:underline">
          {tx.termin}
        </a>}
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-300">
        {tx.hinweis}{' '}
        <Link href="/datenschutz" className="underline">{tx.datenschutz}</Link>
      </p>
    </form>
  )
}
