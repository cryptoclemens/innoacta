import type { Metadata } from 'next'
import Link from 'next/link'
import { LEGAL_NOTICE, PRIVACY_EMAIL } from '@/lib/brand'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung',
  description: 'Datenschutzerklärung der Vencly GmbH gemäß DSGVO.',
  alternates: { canonical: 'https://www.innovation.today/datenschutz/' },
  robots: { index: true, follow: false },
}

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <span className="section-eyebrow mb-4">Rechtliches</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mt-3 mb-2">
          Datenschutzerklärung
        </h1>
        <p className="text-xs text-gray-400 mb-10">Stand: Dezember 2026</p>

        <div className="space-y-10 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">1. Verantwortlicher</h2>
            <p>
              Vencly GmbH<br />
              Leopoldstraße 31, 80802 München<br />
              E-Mail:{' '}
              <a href={`mailto:${PRIVACY_EMAIL}`} className="text-brand-teal dark:text-brand-mint hover:underline">
                {PRIVACY_EMAIL}
              </a>
            </p>
            <p className="mt-3">{LEGAL_NOTICE}</p>
            <p className="mt-3">
              <strong className="text-gray-900 dark:text-white">Datenschutzbeauftragter:</strong>{' '}
              Es ist kein Datenschutzbeauftragter bestellt (keine Verpflichtung nach Art. 37 DSGVO).
              Bei datenschutzbezogenen Anfragen wenden Sie sich direkt an die oben genannte E-Mail-Adresse.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">2. Hosting – Cloudflare Pages</h2>
            <p>
              Diese Website wird auf Servern von Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA
              (nachfolgend „Cloudflare") gehostet. Cloudflare verarbeitet beim Aufruf der Seite automatisch
              technische Zugriffsdaten (IP-Adresse, Browser-Typ, Datum und Uhrzeit des Zugriffs, aufgerufene Seite).
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Zweck und Rechtsgrundlage:</strong> Sicherstellung
              des Betriebs, Abwehr von Angriffen, Fehleranalyse — Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Drittlandtransfer:</strong> Cloudflare ist nach
              dem EU-US Data Privacy Framework (DPF) zertifiziert, das von der EU-Kommission als angemessenes
              Datenschutzniveau anerkannt ist (Angemessenheitsbeschluss vom 10. Juli 2023).
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Speicherdauer:</strong> Serverlogs werden
              typischerweise bis zu 30 Tage gespeichert. Weitere Informationen:{' '}
              <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">
                cloudflare.com/privacypolicy
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">3. Terminbuchung – Cal.com / Microsoft Bookings</h2>
            <p>
              Für die Buchung von Erstgesprächen nutzen wir Cal.com (Cal.com, Inc., 2261 Market Street #4737,
              San Francisco, CA 94114, USA) und Microsoft Bookings (Microsoft Corporation, One Microsoft Way,
              Redmond, WA 98052, USA). Wenn Sie einen Termin buchen, werden die von Ihnen eingegebenen Daten
              (Name, E-Mail-Adresse, optionale Nachricht) an den jeweiligen Anbieter übermittelt und zur
              Terminverwaltung genutzt.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b
              DSGVO (Durchführung vorvertraglicher Maßnahmen).
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Drittlandtransfer:</strong> Beide Anbieter sind
              nach dem EU-US Data Privacy Framework (DPF) zertifiziert.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Speicherdauer:</strong> Buchungsdaten werden
              gelöscht, sobald der Zweck der Terminverwaltung entfällt und keine gesetzlichen Aufbewahrungspflichten
              entgegenstehen. Datenschutzerklärungen:{' '}
              <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">cal.com/privacy</a>
              {' '}|{' '}
              <a href="https://privacy.microsoft.com/de-de/privacystatement" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">privacy.microsoft.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">4. Kontakt per E-Mail und Kontaktformular</h2>
            <p>
              Wenn Sie uns per E-Mail oder über ein Kontaktformular kontaktieren, werden Ihre Angaben inklusive der mitgeteilten
              personenbezogenen Daten zur Bearbeitung der Anfrage und für den Fall von Anschlussfragen gespeichert.
              Eine Weitergabe dieser Daten ohne Ihre Einwilligung erfolgt nicht; davon ausgenommen sind die
              nachfolgend genannten Dienstleister, die in unserem Auftrag tätig sind.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Kontaktformular:</strong> Wir verarbeiten Ihren
              Namen, Ihre E-Mail-Adresse, Ihre Nachricht, die Seite, von der aus Sie das Formular absenden, und,
              falls angegeben, Ihre Firma. Die Angaben werden über unseren Hoster Cloudflare (siehe Abschnitt 2)
              entgegengenommen und über den Versanddienst Resend (Resend, Inc., USA) als E-Mail an uns
              zugestellt. Auf der Website selbst werden sie nicht gespeichert. Zum Schutz vor automatisierten
              Einsendungen prüfen wir, wie viel Zeit zwischen dem Laden der Seite und dem Absenden liegt.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Drittlandtransfer:</strong> Die Übermittlung an
              Resend in die USA erfolgt auf Grundlage der EU-Standardvertragsklauseln, die Bestandteil des
              Auftragsverarbeitungsvertrags sind (siehe Abschnitt 11).
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f
              DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen); bei vorvertraglichem Bezug
              Art. 6 Abs. 1 lit. b DSGVO.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Speicherdauer:</strong> E-Mails werden für die
              Dauer der Geschäftsbeziehung sowie darüber hinaus bis zu 3 Jahren nach Ablauf des letzten Kontakts
              gespeichert (reguläre Verjährungsfrist). Bei steuerrechtlich relevanter Korrespondenz gilt die
              10-jährige Aufbewahrungspflicht nach § 147 AO.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">5. Cookies und lokale Speicherung</h2>
            <p>
              Ohne Ihre Einwilligung setzt diese Website keine Cookies. Analyse-Cookies von Google Analytics
              werden erst gesetzt, nachdem Sie im Cookie-Banner zugestimmt haben (siehe Abschnitt 7). Im
              lokalen Speicher (localStorage) Ihres Browsers legen wir lediglich Ihre Theme-Präferenz
              (Hell/Dunkel-Modus), Ihre Sprachwahl, Ihre Entscheidung im Cookie-Banner und das Schließen
              unseres Hinweises zur Umbenennung ab. Diese Daten verlassen Ihr Gerät nicht und werden nicht an
              Dritte übermittelt. Sie können den lokalen Speicher jederzeit über die Einstellungen Ihres
              Browsers löschen.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">6. Reichweitenmessung – Cloudflare Web Analytics</h2>
            <p>
              Zur Messung der Reichweite nutzen wir Cloudflare Web Analytics, einen Dienst unseres Hosters
              Cloudflare (siehe Abschnitt 2). Dabei werden keine Cookies gesetzt, keine Daten im lokalen
              Speicher Ihres Browsers abgelegt und keine Nutzerprofile gebildet; Besucher werden nicht über
              Seitenaufrufe hinweg wiedererkannt.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Verarbeitete Daten:</strong> aufgerufene Seite,
              verweisende Seite, Browser, Betriebssystem und Gerätetyp, Land sowie Ladezeiten der Seite. Ihre
              IP-Adresse wird nur technisch bedingt zur Übertragung verarbeitet und nicht zur Wiedererkennung
              genutzt. Wir erhalten ausschließlich zusammengefasste Statistiken.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Zweck und Rechtsgrundlage:</strong> Wir möchten
              wissen, wie viele Besucher welche Seiten aufrufen und ob die Website schnell lädt. Rechtsgrundlage
              ist unser berechtigtes Interesse an einer bedarfsgerechten und technisch einwandfreien Website
              (Art. 6 Abs. 1 lit. f DSGVO).
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Drittlandtransfer und Auftragsverarbeitung:</strong>{' '}
              wie in Abschnitt 2 beschrieben (EU-US Data Privacy Framework, Auftragsverarbeitungsvertrag mit
              Cloudflare, siehe Abschnitt 11).
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">7. Google Analytics 4</h2>
            <p>
              Diese Website nutzt Google Analytics 4 (GA4), einen Webanalysedienst der Google LLC,
              1600 Amphitheatre Parkway, Mountain View, CA 94043, USA (innerhalb der EU betrieben
              durch Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland).
              GA4 wird nur aktiviert, wenn Sie Ihre Einwilligung über das Cookie-Banner erteilen. Erst dann
              lädt Ihr Browser das Skript von Google; ohne Einwilligung besteht keine Verbindung zu Google.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Zweck:</strong> Analyse der Websitenutzung
              (Seitenaufrufe, Verweildauer, Einstiegs-/Ausstiegsseiten) zur Verbesserung unseres Angebots.
              Auf der Startseite erfassen wir zusätzlich, welche Abschnitte wie lange sichtbar waren und bei
              welchem Abschnitt Sie die Seite verlassen, ob und wie weit Sie den Erklärfilm abspielen und ob
              Sie auf „Erstgespräch vereinbaren“ klicken.
              Es werden keine personenbezogenen Daten für Werbezwecke verarbeitet und kein Retargeting
              durchgeführt. IP-Adressen werden vor der Speicherung anonymisiert (IP-Masking).
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Rechtsgrundlage:</strong> Art. 6 Abs. 1
              lit. a DSGVO (Einwilligung). Ihre Einwilligung können Sie jederzeit mit Wirkung für die
              Zukunft widerrufen, indem Sie den lokalen Speicher Ihres Browsers löschen oder uns unter{' '}
              <a href={`mailto:${PRIVACY_EMAIL}`} className="text-brand-teal dark:text-brand-mint hover:underline">
                {PRIVACY_EMAIL}
              </a>{' '}
              kontaktieren.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Drittlandtransfer:</strong> Google LLC ist
              nach dem EU-US Data Privacy Framework (DPF) zertifiziert (Angemessenheitsbeschluss der
              EU-Kommission vom 10. Juli 2023). Weitere Informationen:{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">
                policies.google.com/privacy
              </a>
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Speicherdauer:</strong> Analysedaten werden
              in Google Analytics standardmäßig für 14 Monate gespeichert. Cookies werden für die Dauer
              der Browsersitzung bzw. maximal 2 Jahre gesetzt.
            </p>
            <p className="mt-2">
              <strong className="text-gray-900 dark:text-white">Opt-out:</strong> Zusätzlich können Sie
              die Erfassung durch GA4 für alle Websites mit dem{' '}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">
                Google Analytics Opt-out Browser-Add-on
              </a>{' '}
              dauerhaft deaktivieren.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">8. Automatisierte Entscheidungsfindung</h2>
            <p>
              Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von
              Art. 22 DSGVO statt.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">9. Ihre Rechte</h2>
            <p>Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>
                Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO) — insbesondere
                bei Verarbeitungen auf Basis berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO)
              </li>
            </ul>
            <p className="mt-3">
              Zur Ausübung Ihrer Rechte wenden Sie sich bitte an:{' '}
              <a href={`mailto:${PRIVACY_EMAIL}`} className="text-brand-teal dark:text-brand-mint hover:underline">
                {PRIVACY_EMAIL}
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">10. Beschwerderecht</h2>
            <p>
              Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung
              Ihrer personenbezogenen Daten durch uns zu beschweren. Zuständige Aufsichtsbehörde für Bayern:
            </p>
            <p className="mt-2">
              Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)<br />
              Promenade 27, 91522 Ansbach<br />
              <a href="https://www.lda.bayern.de" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">
                www.lda.bayern.de
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">11. Auftragsverarbeitungsverträge (Art. 28 DSGVO)</h2>
            <p>
              Mit allen Dienstleistern, die personenbezogene Daten in unserem Auftrag verarbeiten,
              haben wir Auftragsverarbeitungsverträge (AVV) gemäß Art. 28 DSGVO abgeschlossen.
              Die archivierten Dokumente können hier eingesehen werden:
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="/legal/avv-anthropic-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">
                  Anthropic, Inc. – Data Processing Addendum (DPA)
                </a>
              </li>
              <li>
                <a href="/legal/avv-resend-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">
                  Resend, Inc. – Data Processing Addendum (DPA)
                </a>
              </li>
              <li>
                <a href="/legal/avv-cloudflare-2026.pdf" target="_blank" rel="noopener noreferrer" className="text-brand-teal dark:text-brand-mint hover:underline">
                  Cloudflare, Inc. – Data Processing Addendum v6.4 (April 2026)
                </a>
              </li>
              <li className="text-gray-600 dark:text-gray-300">
                Hetzner Online GmbH – AVV über Kundenportal (Robot/Cloud Console) akzeptiert
              </li>
            </ul>
          </section>

          <div className="pt-6 border-t border-gray-200 dark:border-brand-border">
            <Link href="/impressum" className="text-brand-teal dark:text-brand-mint hover:underline text-sm">
              → Zum Impressum
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
