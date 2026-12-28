'use client'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { usePageTranslation } from '@/lib/hooks/usePageTranslation'

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.innovation.today' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.innovation.today/blog/' },
  ],
}

const articles = [
  {
    slug: 'penetrationstest-kmu-ki-angriffe',
    category: 'KI & Sicherheit',
    title: 'Penetrationstest für KMU: Der Angreifer fragt keine KI um Erlaubnis',
    excerpt: 'Leistungsfähige KI lässt sich für wenige Dollar pro Stunde mieten, auch ohne Schutzregeln. Was das für die Datensicherheit in KMU heißt und was ein Penetrationstest leistet.',
    readTime: '7 Min.',
    date: '28. Dezember 2026',
  },
  {
    slug: 'wenn-ki-den-code-schreibt',
    category: 'KI & Software',
    title: 'Wenn KI den Code schreibt: Leitplanken gegen die neue Wartungslast',
    excerpt: 'KI-Assistenten machen Software schneller – und erzeugen Code, den niemand mehr ganz versteht. Wie man bestehende Systeme mit KI wieder beweglich macht, ohne neue Wartungslast aufzubauen.',
    readTime: '8 Min.',
    date: '5. Oktober 2026',
  },
  {
    slug: 'souffleur-ki-verhandlungscoach',
    category: 'KI & Verhandlung',
    title: 'KI-Verhandlungscoaching für die Käuferseite – der Souffleur-Ansatz',
    excerpt: 'Gong, Clari und Co. coachen Verkäufer. Die Gegenseite ging bisher leer aus. Souffleur schließt diese Lücke: lokal transkribiert via Whisper, cheat-sheet-gesteuert, DSGVO-konform, BYOK.',
    readTime: '8 Min.',
    date: '5. Juni 2026',
  },
  {
    slug: 'innovation-republic-kmu-innovation',
    category: 'KMU & Innovation',
    title: 'Innovation Republic: Strukturierte KMU-Innovation für den Mittelstand',
    excerpt: 'Innovation Republic ist eine kuratierte Plattform, die mittelständische Unternehmen strukturiert mit passenden Innovationspartnern verbindet. Was die Initiative leistet und warum sie keine klassische Beratung ist.',
    readTime: '7 Min.',
    date: '16. Mai 2026',
  },
  {
    slug: 'christoph-werner-dm-wirtschaftspolitik-freiheit',
    category: 'Wirtschaftspolitik',
    title: 'Fußball und Wirtschaft: Was Christoph Werner (dm) der Politik ins Stammbuch schreibt',
    excerpt: 'Beim Ludwig Erhard Gipfel brachte dm-Chef Christoph Werner eine Fußballanalogie, die sitzt: Regeln ja — aber die Spielzüge müssen frei bleiben. Ein Plädoyer für Ordnungspolitik statt Detailregulierung.',
    readTime: '5 Min.',
    date: '30. April 2026',
  },
  {
    slug: 'ki-beratung-mittelstand',
    category: 'KI & Strategie',
    title: 'KI-Beratung im Mittelstand: Geschäftsfeldentwicklung und -validierung mit KI',
    excerpt: 'KI verändert, wie Unternehmen neue Märkte erschließen. Für mittelständische Unternehmen bedeutet das schnellere Entscheidungen mit besserer Datenbasis – statt monatelanger Konzeptarbeit.',
    readTime: '8 Min.',
    date: '1. Mai 2025',
  },
  {
    slug: 'venture-client-mittelstand',
    category: 'Mittelstand',
    title: 'Venture Client im Mittelstand: Chancen, Hürden und wie es gelingt',
    excerpt: 'Venture Clienting funktioniert nicht nur für Konzerne. Gerade mittelständische Unternehmen profitieren besonders – wenn die Methode auf ihre spezifische Situation angepasst wird.',
    readTime: '8 Min.',
    date: '1. Mai 2025',
  },
  {
    slug: 'was-ist-venture-clienting',
    category: 'Venture Clienting',
    title: 'Was ist Venture Clienting? Definition, Prozess und Praxisbeispiele',
    excerpt: 'Venture Clienting ist mehr als ein Buzzword. Hier erklären wir, wie der Prozess wirklich funktioniert, was ihn von CVC unterscheidet und wie ein 90-Tage-Pilotprojekt aussieht.',
    readTime: '6 Min.',
    date: '10. Februar 2025',
  },
  {
    slug: 'geschaeftsfeldentwicklung-methoden',
    category: 'Geschäftsfeldentwicklung',
    title: 'Geschäftsfeldentwicklung: Methoden, Phasen und häufige Fehler',
    excerpt: 'Wie entwickelt man ein neues Geschäftsfeld systematisch – ohne monatelange Strategieprozesse? Wir zeigen, welche Methoden wirklich funktionieren und wo die meisten Projekte scheitern.',
    readTime: '7 Min.',
    date: '28. März 2025',
  },
  {
    slug: 'startup-zusammenarbeit-venture-client',
    category: 'Venture Clienting',
    title: 'Startup-Zusammenarbeit als Chance in wirtschaftlichen Krisenzeiten',
    excerpt: 'Gerade wenn Budgets knapp werden und Effizienz zählt, ist Venture Clienting das unterschätzte Instrument für Unternehmen, die nicht stillstehen wollen.',
    readTime: '8 Min.',
    date: '15. Januar 2024',
  },
  {
    slug: 'venture-clienting-regulierte-branchen',
    category: 'Praxis',
    title: 'Venture Clienting in regulierten Branchen: Energie, Infrastruktur, öffentlicher Sektor',
    excerpt: 'Vergaberecht, lange Entscheidungsprozesse, konservative Strukturen – warum Venture Clienting trotzdem funktioniert und wie man die typischen Hindernisse überwindet.',
    readTime: '9 Min.',
    date: '5. April 2025',
  },
]

export default function BlogPage() {
  const p = usePageTranslation()
  const bl = p.blog

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-16">
            <span className="section-eyebrow mb-4">{bl.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {bl.h1}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl">
              {bl.subtitle}
            </p>
          </div>

          {/* Articles */}
          <div className="space-y-6">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="block glas rounded-[22px] p-8 transition-transform hover:-translate-y-0.5 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-mono text-brand-teal dark:text-brand-mint bg-brand-teal/10 px-3 py-1 rounded-full">{article.category}</span>
                  <span className="text-xs text-gray-600 dark:text-gray-300">{article.date} · {article.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-teal transition-colors">{article.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                <span className="inline-flex items-center gap-1.5 text-brand-teal dark:text-brand-mint text-sm font-medium">
                  {bl.readMore} <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
