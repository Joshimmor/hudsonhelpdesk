'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Replace with your Formspree form ID ───────────────────────────────────
// 1. Go to https://formspree.io and create a free account
// 2. Create a new form, copy the ID (e.g. "xpwzabcd")
// 3. Paste it below
const FORMSPREE_ID = 'YOUR_FORMSPREE_ID'
// ──────────────────────────────────────────────────────────────────────────

type Answer = string | string[]

interface Answers {
  location?: string
  size?: string
  needs?: string[]
  website?: string
}

interface Step {
  id: keyof Answers
  question: string
  sub?: string
  multi?: boolean
  options: { icon: string; label: string; sub?: string; value: string }[]
}

const STEPS: Step[] = [
  {
    id: 'location',
    question: 'Where is your business located?',
    sub: 'We currently serve the Greater New York City area.',
    options: [
      { icon: '🏙️', label: 'NYC (any borough)', sub: 'Manhattan, Brooklyn, Queens, Bronx, Staten Island', value: 'nyc' },
      { icon: '📍', label: 'Greater NYC area', sub: 'Long Island, Westchester, New Jersey', value: 'greater' },
      { icon: '🌎', label: 'Outside NYC area', sub: '', value: 'outside' },
    ],
  },
  {
    id: 'size',
    question: 'How many people work at your business?',
    sub: 'Include yourself and any part-time staff.',
    options: [
      { icon: '👤', label: 'Just me', sub: 'Solo operator', value: '1' },
      { icon: '👥', label: '2–5 employees', sub: '', value: '2-5' },
      { icon: '🏪', label: '6–20 employees', sub: '', value: '6-20' },
      { icon: '🏢', label: '20+ employees', sub: '', value: '20+' },
    ],
  },
  {
    id: 'needs',
    question: 'Which IT services does your business need?',
    sub: 'Select all that apply.',
    multi: true,
    options: [
      { icon: '📷', label: 'Security cameras', value: 'cameras' },
      { icon: '📶', label: 'Wi-Fi / networking', value: 'wifi' },
      { icon: '🔌', label: 'Ethernet cabling', value: 'cabling' },
      { icon: '🖥️', label: 'Computers / POS setup', value: 'computers' },
      { icon: '🗄️', label: 'Database / software', value: 'software' },
      { icon: '❓', label: 'Not sure yet', value: 'unsure' },
    ],
  },
  {
    id: 'website',
    question: 'Does your business currently have a website?',
    options: [
      { icon: '❌', label: 'No website yet', sub: "Starting from scratch", value: 'none' },
      { icon: '🔄', label: 'Outdated site', sub: 'Needs a full redesign', value: 'old' },
      { icon: '✅', label: 'Yes, a recent site', sub: 'Built in the last 2 years', value: 'recent' },
    ],
  },
]

const NEED_LABELS: Record<string, string> = {
  cameras: 'Security cameras',
  wifi: 'Wi-Fi & networking',
  cabling: 'Ethernet cabling',
  computers: 'Computers / POS',
  software: 'Database / software',
}

function qualifies(answers: Answers): boolean {
  const inNYC = answers.location === 'nyc' || answers.location === 'greater'
  const hasEmployees = answers.size !== '1'
  const needs = answers.needs ?? []
  const hasRealNeeds = needs.length >= 1 && !(needs.length === 1 && needs[0] === 'unsure')
  return inNYC && hasEmployees && hasRealNeeds
}

const slideVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
}

export default function QualifyFunnel() {
  const [step, setStep] = useState(0) // 0-3 = questions, 4 = contact form, 5 = result
  const [answers, setAnswers] = useState<Answers>({})
  const [multiSel, setMultiSel] = useState<string[]>([])
  const [form, setForm] = useState({ name: '', business: '', email: '', phone: '', type: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [qualified, setQualified] = useState(false)

  const totalSteps = STEPS.length + 1 // questions + contact form
  const progress = step >= totalSteps ? 100 : Math.round((step / totalSteps) * 100)

  // ── Single-select option chosen ──────────────────────────────────────────
  function handleSingleSelect(stepDef: Step, value: string) {
    setAnswers((prev) => ({ ...prev, [stepDef.id]: value }))
    setTimeout(() => {
      if (step < STEPS.length - 1) {
        setStep(step + 1)
      } else {
        setStep(STEPS.length) // go to contact form
      }
    }, 220)
  }

  // ── Multi-select toggle ──────────────────────────────────────────────────
  function toggleMulti(value: string) {
    setMultiSel((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    )
  }

  function confirmMulti() {
    setAnswers((prev) => ({ ...prev, needs: multiSel }))
    setStep(step + 1)
  }

  // ── Contact form submit → Formspree ─────────────────────────────────────
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')

    const isQualified = qualifies({ ...answers })
    const payload = {
      ...form,
      location: answers.location,
      employees: answers.size,
      it_needs: (answers.needs ?? []).join(', '),
      has_website: answers.website,
      qualified: isQualified ? 'YES' : 'NO',
    }

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Submission failed')
    } catch {
      // In dev / before Formspree is configured, still show result
      console.warn('Formspree not configured yet — showing result anyway.')
    }

    setQualified(isQualified)
    setStep(totalSteps) // show result
    setSubmitting(false)
  }

  const currentStepDef = step < STEPS.length ? STEPS[step] : null

  return (
    <section className="min-h-screen bg-white pt-28 pb-24 px-4">
      <div className="max-w-lg mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-navy/5 text-navy text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Free website check
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-navy mb-3">
            Does your business qualify?
          </h1>
          <p className="text-gray-500 text-base leading-relaxed">
            4 quick questions — find out in under 60 seconds.
          </p>
        </div>

        {/* Progress bar */}
        {step < totalSteps && (
          <div className="h-1 bg-gray-100 rounded-full mb-10 overflow-hidden">
            <motion.div
              className="h-full bg-navy rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        )}

        {/* Steps */}
        <AnimatePresence mode="wait">

          {/* Question steps */}
          {step < STEPS.length && currentStepDef && (
            <motion.div
              key={`step-${step}`}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              {step > 0 && (
                <button
                  onClick={() => { setStep(step - 1); setMultiSel([]) }}
                  className="flex items-center gap-1 text-sm text-gray-400 hover:text-navy mb-6 transition-colors"
                >
                  ← Back
                </button>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Step {step + 1} of {totalSteps}
              </p>
              <h2 className="font-display text-2xl font-bold text-navy mb-1">
                {currentStepDef.question}
              </h2>
              {currentStepDef.sub && (
                <p className="text-gray-400 text-sm mb-6">{currentStepDef.sub}</p>
              )}

              <div className="flex flex-col gap-3">
                {currentStepDef.options.map((opt) => {
                  const isSelected = currentStepDef.multi
                    ? multiSel.includes(opt.value)
                    : answers[currentStepDef.id] === opt.value

                  return (
                    <motion.button
                      key={opt.value}
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        currentStepDef.multi
                          ? toggleMulti(opt.value)
                          : handleSingleSelect(currentStepDef, opt.value)
                      }
                      className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-150 ${
                        isSelected
                          ? 'border-navy border-2 bg-navy/5'
                          : 'border-gray-200 hover:border-navy/40 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-2xl w-9 text-center flex-shrink-0">{opt.icon}</span>
                      <div>
                        <p className="font-semibold text-navy text-sm">{opt.label}</p>
                        {opt.sub && <p className="text-xs text-gray-400 mt-0.5">{opt.sub}</p>}
                      </div>
                      {isSelected && (
                        <span className="ml-auto text-navy text-lg">✓</span>
                      )}
                    </motion.button>
                  )
                })}
              </div>

              {currentStepDef.multi && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: multiSel.length > 0 ? 1 : 0 }}
                  onClick={confirmMulti}
                  disabled={multiSel.length === 0}
                  className="w-full mt-5 bg-navy text-white py-4 rounded-xl font-semibold text-base hover:bg-navy-700 transition-colors disabled:opacity-40"
                >
                  Continue →
                </motion.button>
              )}
            </motion.div>
          )}

          {/* Contact form */}
          {step === STEPS.length && (
            <motion.div
              key="contact-form"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <button
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1 text-sm text-gray-400 hover:text-navy mb-6 transition-colors"
              >
                ← Back
              </button>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Last step — {totalSteps} of {totalSteps}
              </p>
              <h2 className="font-display text-2xl font-bold text-navy mb-1">
                Tell us about your business
              </h2>
              <p className="text-gray-400 text-sm mb-7">
                We'll be in touch within a few hours.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-medium">Your name *</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-medium">Business name</label>
                    <input
                      type="text"
                      placeholder="Jane's Diner"
                      value={form.business}
                      onChange={(e) => setForm({ ...form, business: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-medium">Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-medium">Phone</label>
                    <input
                      type="tel"
                      placeholder="(212) 555-0100"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-medium">Business type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition bg-white"
                  >
                    <option value="" disabled>Select...</option>
                    <option>Restaurant / café</option>
                    <option>Retail shop</option>
                    <option>Salon / spa</option>
                    <option>Office / professional services</option>
                    <option>Other</option>
                  </select>
                </div>

                {submitError && (
                  <p className="text-red-500 text-sm">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-navy text-white py-4 rounded-xl font-semibold text-base hover:bg-navy-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                      Checking...
                    </>
                  ) : (
                    'Check my eligibility →'
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  No spam, no commitment. We'll be in touch within a few hours.
                </p>
              </form>
            </motion.div>
          )}

          {/* Result — Qualified */}
          {step === totalSteps && qualified && (
            <motion.div
              key="qualified"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-3xl mx-auto mb-5">
                ✅
              </div>
              <h2 className="font-display text-3xl font-bold text-navy mb-2">You qualify!</h2>
              <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-sm mx-auto">
                Great news — your business is a strong fit for our free website program.
              </p>

              {/* What you get */}
              <div className="bg-gray-50 rounded-2xl p-5 text-left mb-4">
                <p className="font-semibold text-navy text-sm mb-1">🎁 Free professional website</p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  A fully custom, mobile-friendly website — designed and built by our team at no cost to you.
                </p>
              </div>

              {/* IT needs summary */}
              {(answers.needs ?? []).filter((n) => n !== 'unsure').length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-5 text-left mb-6">
                  <p className="font-semibold text-navy text-sm mb-2">⚙️ IT services we'll assess</p>
                  <div className="flex flex-wrap gap-2">
                    {(answers.needs ?? [])
                      .filter((n) => n !== 'unsure')
                      .map((n) => (
                        <span
                          key={n}
                          className="text-xs bg-navy/10 text-navy font-medium px-3 py-1 rounded-full"
                        >
                          {NEED_LABELS[n] ?? n}
                        </span>
                      ))}
                  </div>
                </div>
              )}

              <a
                href="tel:2125550198"
                className="flex items-center justify-center gap-2 w-full bg-navy text-white py-4 rounded-xl font-semibold text-base hover:bg-navy-700 transition-colors mb-3"
              >
                📞 Call us to schedule — (212) 555-0198
              </a>
              <a
                href="/#contact"
                className="flex items-center justify-center gap-2 w-full border border-gray-200 text-navy py-4 rounded-xl font-medium text-base hover:bg-gray-50 transition-colors"
              >
                Or send us a message
              </a>
              <p className="text-xs text-gray-400 mt-4">
                We'll reach out within a few hours to schedule your free consultation.
              </p>
            </motion.div>
          )}

          {/* Result — Disqualified */}
          {step === totalSteps && !qualified && (
            <motion.div
              key="disqualified"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-5">
                ℹ️
              </div>
              <h2 className="font-display text-3xl font-bold text-navy mb-2">
                Not quite the right fit
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-sm mx-auto">
                Your business doesn't meet the free website criteria right now — but we'd still love to help.
              </p>

              {/* Paid options */}
              <div className="grid grid-cols-2 gap-3 mb-6 text-left">
                {/* Starter */}
                <div className="border border-gray-200 rounded-2xl p-5">
                  <p className="font-semibold text-navy text-sm mb-1">Starter site</p>
                  <p className="font-display text-3xl font-bold text-navy">$499</p>
                  <p className="text-xs text-gray-400 mb-4">one-time</p>
                  <ul className="space-y-2">
                    {['3-page website', 'Mobile friendly', 'Contact form', 'Google-ready'].map((f) => (
                      <li key={f} className="text-xs text-gray-500 flex items-center gap-2">
                        <span className="text-green-500">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Growth — featured */}
                <div className="border-2 border-navy rounded-2xl p-5 relative">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-navy text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Most popular
                  </span>
                  <p className="font-semibold text-navy text-sm mb-1">Growth site</p>
                  <p className="font-display text-3xl font-bold text-navy">$999</p>
                  <p className="text-xs text-gray-400 mb-4">one-time</p>
                  <ul className="space-y-2">
                    {['6-page website', 'Custom design', 'SEO optimized', '30-day support'].map((f) => (
                      <li key={f} className="text-xs text-gray-500 flex items-center gap-2">
                        <span className="text-green-500">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href="/#contact"
                className="flex items-center justify-center gap-2 w-full bg-navy text-white py-4 rounded-xl font-semibold text-base hover:bg-navy-700 transition-colors mb-3"
              >
                Talk to us about pricing →
              </a>
              <a
                href="/#services"
                className="flex items-center justify-center gap-2 w-full border border-gray-200 text-navy py-4 rounded-xl font-medium text-base hover:bg-gray-50 transition-colors"
              >
                See all our IT services
              </a>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  )
}
