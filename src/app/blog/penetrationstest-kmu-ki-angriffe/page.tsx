import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { calButtonProps } from '@/components/layout/CalProvider'

const URL = 'https://www.innovation.today/blog/penetrationstest-kmu-ki-angriffe/'
const HEADLINE = 'Penetrationstest für KMU: Der Angreifer fragt keine KI um Erlaubnis'
const TITLE = 'Penetrationstest für KMU: Datensicherheit trotz KI-Angriffen'
const DESCRIPTION =
  'KI ohne Schutzregeln lässt sich für wenige Dollar pro Stunde mieten. Was das für die Datensicherheit in KMU heißt und was ein Penetrationstest leistet.'

const QUELLEN = {
  beitrag: 'https://de.linkedin.com/posts/lukaskahle_deepseek-uncensored-hacke-diese-app-activity-7543302955840598018-U0rs',
  benchmark: 'https://github.com/AWolf81/runpod-deepseek-v41-flash',
  bsi: 'https://bsi-lagebericht.de/system/files/download/2026-11/Die%20Lage%20der%20IT-Sicherheit%20in%20Deutschland%202026_komplett_201126_0.pdf',
  bitkom: 'https://www.bitkom.org/sites/main/files/2026-09/bitkom-studienbericht-wirtschaftsschutz-2026.pdf',
  bsig: 'https://www.gesetze-im-internet.de/bsig_2025/__30.html',
  dsgvo: 'https://dsgvo-gesetz.de/art-32-dsgvo/',
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: HEADLINE, description: DESCRIPTION },
}

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: HEADLINE,
  description: DESCRIPTION,
  author: { '@type': 'Person', name: 'Clemens Pompeÿ', url: 'https://www.innovation.today/ueber-uns/' },
  publisher: { '@type': 'Organization', name: 'innovation.today', legalName: 'Vencly GmbH', url: 'https://www.innovation.today' },
  url: URL,
  datePublished: '2026-12-28',
  dateModified: '2026-12-28',
  inLanguage: 'de',
  about: [
    { '@type': 'Thing', name: 'Penetrationstest' },
    { '@type': 'Thing', name: 'Datensicherheit' },
    { '@type': 'Thing', name: 'IT-Sicherheit für KMU' },
    { '@type': 'Thing', name: 'Künstliche Intelligenz' },
  ],
}

// Eine Quelle für sichtbare FAQ und strukturierte Daten: Google verlangt, dass beide übereinstimmen.
const faq = [
  {
    frage: 'Was ist ein Penetrationstest?',
    antwort:
      'Ein Penetrationstest ist ein beauftragter, kontrollierter Angriff auf die eigenen Systeme. Fachleute versuchen, mit den Mitteln echter Angreifer einzudringen, und dokumentieren, welche Lücken sich ausnutzen lassen, welche Daten erreichbar wären und was zuerst behoben werden sollte.',
  },
  {
    frage: 'Worin unterscheidet sich ein Penetrationstest von einem Schwachstellenscan?',
    antwort:
      'Ein Schwachstellenscan gleicht Systeme automatisch mit bekannten Lücken ab. Ein Penetrationstest prüft, ob sich diese Lücken tatsächlich ausnutzen und miteinander kombinieren lassen, und findet auch Fehler in Abläufen und Berechtigungen, die kein Scanner kennt.',
  },
  {
    frage: 'Ist ein Penetrationstest für KMU gesetzlich vorgeschrieben?',
    antwort:
      'Weder Art. 32 DSGVO noch § 30 BSI-Gesetz (NIS2) nennen den Penetrationstest ausdrücklich. Beide verlangen in ihrem Anwendungsbereich aber, die Wirksamkeit der Schutzmaßnahmen zu bewerten. Ein Penetrationstest ist ein naheliegender Weg dazu. Ob und wie Ihr Unternehmen betroffen ist, sollte im Einzelfall rechtlich geprüft werden.',
  },
  {
    frage: 'Wie oft sollte ein KMU einen Penetrationstest durchführen?',
    antwort:
      'Sinnvoll ist ein Test vor dem Start neuer Anwendungen, nach größeren Änderungen und danach in regelmäßigen Abständen. Dazwischen gehören automatische Scans und schnelles Einspielen von Updates zum Alltag, weil neue Schwachstellen täglich bekannt werden.',
  },
  {
    frage: 'Was kostet ein Penetrationstest für kleine und mittlere Unternehmen?',
    antwort:
      'Das hängt vom Umfang ab: wie viele Systeme und Anwendungen geprüft werden, wie tief der Test geht und ob ein Nachtest enthalten ist. Wer mit den aus dem Internet erreichbaren Systemen und der Anwendung mit den sensibelsten Daten beginnt, hält den Aufwand überschaubar.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ frage, antwort }) => ({
    '@type': 'Question',
    name: frage,
    acceptedAnswer: { '@type': 'Answer', text: antwort },
  })),
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.innovation.today/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.innovation.today/blog/' },
    { '@type': 'ListItem', position: 3, name: 'Penetrationstest für KMU', item: URL },
  ],
}

const selfCheckItems = [
  'Niemand kann aus dem Stand sagen, welche Ihrer Systeme aus dem Internet erreichbar sind.',
  'Kritische Updates brauchen länger als eine Woche, bis sie überall eingespielt sind.',
  'Einzelne Zugänge funktionieren noch ohne zweiten Faktor, etwa für Dienstleister oder Administratoren.',
  'Ihr Notfallplan wurde noch nie geübt, oder er liegt nur auf dem Server, der ausfallen könnte.',
  'Ihre Anwendungen wurden noch nie von außen angegriffen – jedenfalls nicht in Ihrem Auftrag.',
]

const prose =
  'prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white prose-h2:text-xl prose-h2:mt-10 prose-h3:text-lg prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:leading-relaxed prose-a:text-brand-teal dark:prose-a:text-brand-mint prose-strong:text-gray-800 dark:prose-strong:text-white prose-blockquote:border-brand-teal dark:prose-blockquote:text-gray-300'

function Quelle({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function ArticlePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <Link href="/blog" className="inline-flex items-center gap-2 text-brand-teal dark:text-brand-mint hover:text-teal-400 text-sm mb-10 transition-colors">
            <ArrowLeft size={16} /> Alle Artikel
          </Link>

          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono text-brand-teal dark:text-brand-mint bg-brand-teal/10 px-3 py-1 rounded-full">KI & Sicherheit</span>
              <span className="text-xs text-gray-600 dark:text-gray-300">28. Dezember 2026 · 7 Min. Lesezeit</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
              {HEADLINE}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Viele Unternehmen diskutieren noch, ob Mitarbeitende ChatGPT öffnen dürfen. Angreifer mieten sich derweil ein Sprachmodell, das keine Fragen stellt. Für die Datensicherheit in kleinen und mittleren Unternehmen folgt daraus vor allem eines: Der eigene Schutz muss halten, egal welche KI auf der anderen Seite sitzt.
            </p>
          </div>

          <article className={prose}>

            <h2>Leistungsfähige KI kostet 5,38 Dollar pro Stunde</h2>
            <p>
              Den Anstoß zu diesem Artikel gab ein <Quelle href={QUELLEN.beitrag}>LinkedIn-Beitrag von Lukas Kahle</Quelle>. Seine Frage: Was kostet es, eine wirklich leistungsfähige KI selbst zu betreiben, ohne die Kontrolle eines großen Anbieters?
            </p>
            <p>
              Die Antwort steht in einem <Quelle href={QUELLEN.benchmark}>öffentlich dokumentierten Test</Quelle>. Das offene Modell DeepSeek V4.1 Flash läuft in einer komprimierten Fassung auf zwei gemieteten Grafikkarten, mit rund 80 Tokens pro Sekunde und für 5,38 US-Dollar pro Stunde. Vier Tage Dauerbetrieb kosten gut 500 Dollar. Ein eigenes Rechenzentrum braucht dafür niemand mehr.
            </p>
            <p>
              Getestet wurde das reguläre Modell. Von offenen Modellen kursieren aber auch veränderte Varianten, deren Schutzregeln gezielt abgeschwächt wurden. Sie lehnen heikle Anfragen seltener ab. Und wer sich mit einem kleineren Modell begnügt, braucht nicht einmal gemietete Hardware: In der Diskussion unter dem Beitrag hieß es, dafür reiche ein Mac mini.
            </p>
            <p>
              Das deckt sich mit der Einschätzung des Bundesamts für Sicherheit in der Informationstechnik. Laut <Quelle href={QUELLEN.bsi}>BSI-Lagebericht 2026</Quelle> liegen offene Modelle bei komplexen Cyberfähigkeiten zwar noch hinter den Spitzenmodellen, holen aber auf. Der Betrieb auf hochwertiger Consumer-Hardware sei vorstellbar.
            </p>

            <h2>Warum die Schutzregeln der KI-Anbieter Ihr Unternehmen nicht schützen</h2>
            <p>
              ChatGPT und andere Dienste lehnen Anfragen wie „Hacke diese App“ in der Regel ab. Das ist richtig, hilft Ihnen aber wenig: Wer ernsthaft angreifen will, nimmt ein anderes Modell. Er braucht dafür keine Freigabe der Geschäftsführung und keinen Termin beim Datenschutzbeauftragten.
            </p>
            <p>
              Der wichtigste Einwand aus den Kommentaren geht deshalb noch einen Schritt weiter. Entscheidend sei gar nicht, ob Angreifer solche Regeln umgehen können. Entscheidend sei, dass Unternehmen ihre Sicherheit nie darauf aufbauen dürfen. Wir sehen das genauso.
            </p>
            <blockquote>
              <p>Ihre Sicherheit muss auch gegen ein Modell funktionieren, das sich an keine Regel hält.</p>
            </blockquote>

            <h2>KMU stehen im Fokus der Angreifer</h2>
            <p>
              „Bei uns gibt es doch nichts zu holen“ ist ein teurer Irrtum. Die aktuellen Zahlen zeigen ein anderes Bild:
            </p>
            <ul>
              <li><strong>90 Prozent</strong> der angezeigten Ransomware-Vorfälle trafen 2025 kleine und mittlere Unternehmen. Im Jahr davor waren es 80 Prozent (<Quelle href={QUELLEN.bsi}>BSI</Quelle>).</li>
              <li><strong>8 Tage</strong> vergingen im zweiten Quartal 2026 im Schnitt, bis eine bekannt gewordene Schwachstelle ausgenutzt wurde. Im vorherigen Berichtszeitraum waren es noch 53 Tage (<Quelle href={QUELLEN.bsi}>BSI</Quelle>).</li>
              <li><strong>55 Prozent</strong> der Mindestanforderungen erfüllten Unternehmen im CyberRisikoCheck des BSI durchschnittlich. Gleichzeitig hielten 90 Prozent der befragten Unternehmen ihre Cybersicherheit für „gut“ oder „sehr gut“ (<Quelle href={QUELLEN.bsi}>BSI</Quelle>).</li>
              <li><strong>58 Prozent</strong> der Unternehmen ab zehn Beschäftigten erlitten binnen zwölf Monaten einen Schaden durch Cyberangriffe (<Quelle href={QUELLEN.bitkom}>Bitkom</Quelle>).</li>
            </ul>
            <p>
              Die Lücke zwischen Selbstbild und Prüfergebnis ist der eigentliche Befund. Und sie wird gefährlicher, wenn Angreifer schneller werden: Wer Updates einmal im Quartal einspielt, ist bei acht Tagen Vorlauf regelmäßig zu spät.
            </p>

            <h2>Dieselbe Technik hilft auch der Verteidigung</h2>
            <p>
              Unter dem Beitrag gab es deutlichen Widerspruch gegen den Ruf nach strengeren Regeln für offene Modelle. Das Argument: Offene Modelle erlauben jedem Unternehmen, die eigenen Schwachstellen selbst zu finden und zu schließen. Schränkt man sie ein, liegen die stärksten Werkzeuge nur noch bei wenigen großen Anbietern, und die Verteidiger stehen schlechter da.
            </p>
            <p>
              Daran ist viel richtig. Auch das BSI rät, Sprachmodelle als Schwachstellenscanner für die Verteidigung zu nutzen, statt sie den Angreifern zu überlassen. Für KMU haben selbst betriebene Modelle einen weiteren Vorteil: Quellcode und Prüfergebnisse verlassen das eigene Haus nicht.
            </p>
            <p>
              Ein Selbstläufer ist das nicht. Ein Modell liefert Hinweise, darunter auch falsche. Jemand muss beurteilen, welche Lücke echt ist, was sie für das Geschäft bedeutet und was zuerst behoben wird. Der Vorsprung entsteht erst, wenn aus Funden auch Korrekturen werden.
            </p>

            <h2>Was ein Penetrationstest für KMU leistet</h2>
            <p>
              Ein Penetrationstest ist ein beauftragter Angriff unter kontrollierten Bedingungen. Er beantwortet die Frage, die kein Fragebogen beantwortet: Wie weit käme jemand, der es ernst meint? Üblich sind fünf Schritte:
            </p>
            <ol>
              <li><strong>Umfang festlegen.</strong> Welche Systeme werden geprüft, wie tief und in welchem Zeitfenster? Dazu gehört eine schriftliche Freigabe, auch von Hosting-Anbietern und Dienstleistern, wo sie nötig ist. Ohne Auftrag ist ein solcher Test kein Test, sondern möglicherweise strafbar.</li>
              <li><strong>Angriffsfläche erfassen.</strong> Was ist von außen sichtbar? Oft tauchen hier vergessene Testserver, alte Zugänge und offene Schnittstellen auf.</li>
              <li><strong>Angreifen.</strong> Lücken werden nicht nur aufgelistet, sondern kontrolliert ausgenutzt und kombiniert. Erst so zeigt sich, ob drei kleine Schwächen zusammen den Weg zur Kundendatenbank öffnen.</li>
              <li><strong>Bericht mit Reihenfolge.</strong> Verständlich für die Geschäftsführung, genau genug für die IT, sortiert nach Risiko für das Unternehmen.</li>
              <li><strong>Beheben und nachtesten.</strong> Ein Bericht in der Schublade schützt niemanden. Erst der Nachtest zeigt, dass die Lücke zu ist.</li>
            </ol>
            <p>
              Wer selbst KI einsetzt, sollte sie mitprüfen lassen. Chatbots und KI-Agenten lassen sich über eingeschleuste Anweisungen manipulieren, geben dann im schlimmsten Fall interne Daten preis oder lösen Aktionen in angeschlossenen Systemen aus.
            </p>

            <h2>Vier Grundlagen, die auch gegen KI-Angriffe halten müssen</h2>
            <p>
              In den Kommentaren fiel eine Aufzählung, die sich gut als Prüfliste eignet: Identitätsmanagement, Segmentierung, Monitoring und ein geübter Notfallplan. Wie nötig sie ist, zeigt die <Quelle href={QUELLEN.bitkom}>Bitkom-Studie</Quelle>, in der betroffene Unternehmen Gründe für erfolgreiche Angriffe nennen.
            </p>
            <ul>
              <li><strong>Identitäten und Zugriffe.</strong> Zweiter Faktor für alle, Rechte nur so weit wie nötig, alte Konten abschalten. 55 Prozent der Betroffenen nennen Schwächen an dieser Stelle als Grund für den erfolgreichen Angriff.</li>
              <li><strong>Segmentierung.</strong> Ein gekaperter Arbeitsplatz darf nicht zum Schlüssel für Produktion, Buchhaltung und Datensicherung werden. Ob die Trennung wirklich hält, zeigt erst der Test.</li>
              <li><strong>Monitoring.</strong> Mit 59 Prozent ist die unzureichende Erkennung von Vorfällen der meistgenannte Grund. Ein Penetrationstest ist zugleich eine Probe: Hat überhaupt jemand den Angriff bemerkt?</li>
              <li><strong>Geübter Notfallplan.</strong> Wer entscheidet, wer meldet, wer informiert Kunden, und kommt die Datensicherung wirklich zurück? Der Plan muss auch dann erreichbar sein, wenn die IT stillsteht.</li>
            </ul>
            <p>
              Dazu kommt eine fünfte, unspektakuläre Maßnahme, die das BSI ausdrücklich empfiehlt: Sicherheitsupdates automatisch einspielen. Und weil 57 Prozent der Betroffenen Fehlkonfigurationen nennen, lohnt sich auch der Blick auf Einstellungen, die seit Jahren niemand angefasst hat.
            </p>

            <h2>Datensicherheit, DSGVO und NIS2: Was verlangt wird</h2>
            <p>
              Wer personenbezogene Daten verarbeitet, muss sie angemessen schützen. <Quelle href={QUELLEN.dsgvo}>Art. 32 DSGVO</Quelle> nennt dafür unter anderem ein Verfahren, mit dem die Wirksamkeit der Schutzmaßnahmen regelmäßig überprüft wird. Für Unternehmen, die unter die deutsche NIS2-Umsetzung fallen, verlangt <Quelle href={QUELLEN.bsig}>§ 30 BSI-Gesetz</Quelle> ebenfalls Verfahren zur Bewertung der Wirksamkeit und schließt die Sicherheit der Lieferkette ein. Kleinere Zulieferer können die Anforderungen deshalb über ihre Kunden erreichen.
            </p>
            <p>
              Der Penetrationstest wird in beiden Vorschriften nicht ausdrücklich genannt. Er ist aber ein naheliegender Weg, Wirksamkeit zu belegen, statt sie nur zu behaupten. Ob und in welchem Umfang Ihr Unternehmen betroffen ist, gehört im Einzelfall rechtlich geprüft.
            </p>

            <h2>Und wenn die KI eines Tages von allein angreift?</h2>
            <p>
              Eine Sorge aus der Diskussion reicht weiter: mächtige KI-Systeme, die sich selbst im Netz verbreiten. Auf solche Szenarien muss kein Mittelständler heute eine eigene Antwort haben. Das BSI beschreibt aber bereits KI-Agenten, die Schwachstellen finden, passenden Angriffscode entwickeln und mehrere Lücken verketten. Gegen beides hilft dasselbe: wenig Angriffsfläche, schnelle Updates, getrennte Netze und jemand, der hinschaut.
            </p>

            <h2>Fazit: Prüfen, bevor es andere tun</h2>
            <p>
              Die Frage, ob KI-Modelle strenger geregelt werden sollten, ist wichtig, wird aber nicht in Ihrem Unternehmen entschieden. Dort entscheidet sich etwas anderes: ob bekannt ist, wo die eigenen Lücken liegen. Ein Angriff mit KI ist für wenige Dollar pro Stunde zu haben. Die ehrliche Antwort auf die Frage, wie weit er käme, sollte aus einem Test stammen und nicht aus einem Vorfall.
            </p>

            <h2>Häufige Fragen zum Penetrationstest für KMU</h2>
            {faq.map(({ frage, antwort }) => (
              <div key={frage}>
                <h3>{frage}</h3>
                <p>{antwort}</p>
              </div>
            ))}
          </article>

          <div className="mt-12 mb-12">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Weitere Artikel</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { href: '/blog/wenn-ki-den-code-schreibt', cat: 'KI & Software', title: 'Wenn KI den Code schreibt: Leitplanken gegen die neue Wartungslast' },
                { href: '/blog/ki-beratung-mittelstand', cat: 'KI & Strategie', title: 'KI-Beratung im Mittelstand: Geschäftsfeldentwicklung und -validierung mit KI' },
              ].map(a => (
                <Link key={a.href} href={a.href} className="block glas rounded-[22px] p-4 transition-transform hover:-translate-y-0.5 group">
                  <span className="text-xs font-mono text-brand-teal dark:text-brand-mint">{a.cat}</span>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-brand-teal transition-colors mt-1 leading-snug">{a.title}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Autor */}
          <div className="pt-8 border-t border-gray-200 dark:border-brand-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal dark:text-brand-mint font-bold text-lg">C</div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Clemens Pompeÿ</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Gründer, Vencly GmbH · KI & Sicherheit</div>
              </div>
            </div>
          </div>

          {/* Selbstcheck */}
          <div className="mt-12 glas rounded-[22px] p-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Wie weit käme ein Angreifer bei Ihnen?</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">Wenn mindestens zwei der folgenden Aussagen zutreffen, lohnt sich ein Gespräch über einen Penetrationstest:</p>
            <ul className="space-y-3 mb-8">
              {selfCheckItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 size={18} className="text-brand-teal dark:text-brand-mint shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                {...calButtonProps}
                className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-night dark:bg-brand-mint dark:hover:bg-white text-white dark:text-brand-navy font-semibold px-6 py-3 rounded transition-colors cursor-pointer"
              >
                Kostenlos besprechen <ArrowRight size={16} />
              </button>
              <Link href="/ki-sicherheit" className="inline-flex items-center gap-2 text-brand-teal dark:text-brand-mint hover:text-teal-400 font-medium transition-colors text-sm">
                Unsere Leistung: KI & Sicherheit <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
