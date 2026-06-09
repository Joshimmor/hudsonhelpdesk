'use client'

import { motion } from 'framer-motion'
import FadeIn from './FadeIn'

export default function QualifyBanner() {
  return (
    <section className="py-20 bg-navy overflow-hidden relative">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Left */}
          <FadeIn direction="left" className="max-w-xl">
            <span className="inline-block bg-white/10 text-white/70 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              Limited spots available
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Get a free website
              <br />
              for your business.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              We're offering free professional websites to qualifying NYC small businesses — restaurants, shops, and more. Takes 60 seconds to find out if you qualify.
            </p>

            {/* Checklist */}
            <ul className="mt-6 space-y-2">
              {[
                'Custom designed, mobile-friendly site',
                'Built by real humans who know NYC',
                'No catch — just ongoing IT partnership',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/70 text-sm">
                  <span className="w-5 h-5 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Right — CTA card */}
          <FadeIn direction="right" delay={0.15} className="w-full md:w-auto flex-shrink-0">
            <div className="bg-white rounded-2xl p-8 text-center shadow-2xl w-full md:w-80">
              <div className="text-4xl mb-3">🎁</div>
              <h3 className="font-display text-2xl font-bold text-navy mb-2">
                Free website check
              </h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Answer 4 quick questions and find out instantly if your business qualifies.
              </p>

              {/* Mini step indicators */}
              <div className="flex items-center justify-center gap-2 mb-6">
                {['Location', 'Size', 'IT needs', 'Details'].map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-6 bg-navy rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {i + 1}
                      </div>
                      <span className="text-xs text-gray-400 mt-1 hidden sm:block">{s}</span>
                    </div>
                    {i < 3 && <div className="w-4 h-px bg-gray-200 mb-4" />}
                  </div>
                ))}
              </div>

              <a
                href="/qualify"
                className="block w-full bg-navy text-white py-4 rounded-xl font-semibold text-base hover:bg-navy-700 transition-colors"
              >
                Check eligibility — free →
              </a>
              <p className="text-xs text-gray-400 mt-3">No commitment. Takes under 60 seconds.</p>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
