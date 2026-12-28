'use client'
import Link from 'next/link'
import { Mail, MapPin, ExternalLink, FileText, Shield } from 'lucide-react'
import { BOOKING_URL, SUPPORT_EMAIL } from '@/lib/brand'
import KontaktFormular from '@/components/sections/KontaktFormular'
import { usePageTranslation } from '@/lib/hooks/usePageTranslation'

export default function ContactPage() {
  const p = usePageTranslation()
  const ct = p.contact

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-eyebrow justify-center mb-4">{ct.eyebrow}</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mt-3 mb-6">
            {ct.h1}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl mx-auto">
            {ct.subtitle}
          </p>
        </div>

        {/* Kontaktformular (Terminbuchung steht weiter unten als eigene Karte) */}
        <div className="glas rounded-[22px] p-6 sm:p-10 mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">{p.kontaktFormular.titel}</h2>
          <KontaktFormular mitTermin={false} platzhalter="" />
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6 md:grid-cols-2 mb-16">
          <div className="glas rounded-[22px] p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-brand-teal/10 rounded flex items-center justify-center">
                <Mail size={20} className="text-brand-teal dark:text-brand-mint" />
              </div>
              <h2 className="text-gray-900 dark:text-white font-semibold">{ct.emailLabel}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
              {ct.emailDesc}
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-brand-teal dark:text-brand-mint hover:text-brand-teal-dark transition-colors"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>

          <div className="glas rounded-[22px] p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-brand-teal/10 rounded flex items-center justify-center">
                <MapPin size={20} className="text-brand-teal dark:text-brand-mint" />
              </div>
              <h2 className="text-gray-900 dark:text-white font-semibold">{ct.locationLabel}</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">Vencly GmbH</p>
            <p className="text-gray-600 dark:text-gray-300 text-sm">Leopoldstraße 31, 80802 München</p>
          </div>
        </div>

        {/* Demo CTA */}
        <div className="glas rounded-[22px] ring-1 ring-brand-teal/25 p-10 text-center mb-20">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-3">
            {ct.demoH2}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
            {ct.demoP}
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-night dark:bg-brand-mint dark:hover:bg-white text-white dark:text-brand-navy font-semibold px-8 py-3 rounded transition-colors"
          >
            {ct.demoButton}
            <ExternalLink size={16} />
          </a>
        </div>

        {/* Legal links */}
        <div className="border-t border-gray-200 dark:border-brand-border pt-12">
          <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mb-6">{ct.legalH2}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/impressum"
              className="flex items-center gap-4 glas rounded-[22px] p-5 transition-transform hover:-translate-y-0.5 group"
            >
              <div className="w-9 h-9 bg-brand-teal/10 rounded flex items-center justify-center flex-shrink-0">
                <FileText size={17} className="text-brand-teal dark:text-brand-mint" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-brand-teal transition-colors">{ct.impressumLabel}</p>
                <p className="text-xs text-gray-400 mt-0.5">{ct.impressumNote}</p>
              </div>
            </Link>
            <Link
              href="/datenschutz"
              className="flex items-center gap-4 glas rounded-[22px] p-5 transition-transform hover:-translate-y-0.5 group"
            >
              <div className="w-9 h-9 bg-brand-teal/10 rounded flex items-center justify-center flex-shrink-0">
                <Shield size={17} className="text-brand-teal dark:text-brand-mint" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-brand-teal transition-colors">{ct.datenschutzLabel}</p>
                <p className="text-xs text-gray-400 mt-0.5">{ct.datenschutzNote}</p>
              </div>
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}
