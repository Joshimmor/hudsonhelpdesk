'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeIn from './FadeIn'

const services = [
  'Camera System Installation',
  'Computer Setup & Support',
  'Wi-Fi & Networking',
  'Ethernet Cabling',
  'Database Solution',
  'Software Integration',
  'Not sure — I need advice',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'contact', ...form }),
      })
      if (!res.ok) throw new Error('Failed')
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please call us at (212) 555-0198.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: info */}
          <FadeIn direction="left">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">
              Get in touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2 mb-4">
              Let's talk about
              <br />
              your business.
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Free consultation, zero obligation. Tell us what's going on and we'll come to you anywhere in Greater NYC.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: '📞',
                  label: 'Phone',
                  value: '(212) 555-0198',
                  sub: 'Mon–Sat, 8am–7pm',
                },
                {
                  icon: '✉️',
                  label: 'Email',
                  value: 'hello@hudsonhelpdesk.com',
                  sub: 'We reply within a few hours',
                },
                {
                  icon: '📍',
                  label: 'Service Area',
                  value: 'All 5 Boroughs + Greater NYC',
                  sub: 'Long Island · Westchester · NJ',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-lg flex-shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">{item.label}</p>
                    <p className="text-navy font-semibold text-sm">{item.value}</p>
                    <p className="text-gray-400 text-xs">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-gray-200">
              <p className="text-sm text-gray-400 mb-3 font-medium">Emergency support available</p>
              <a
                href="tel:9177738167"
                className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-navy-700 transition-colors"
              >
                📞 Call Now
              </a>
            </div>
          </FadeIn>

          {/* Right: form */}
          <FadeIn direction="right" delay={0.1}>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 md:p-8">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <h3 className="font-display text-xl font-bold text-navy mb-5">
                      Book a free consultation
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Your name</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Business name</label>
                        <input
                          type="text"
                          name="business"
                          value={form.business}
                          onChange={handleChange}
                          placeholder="Smith's Diner"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="(212) 555-0100"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">What do you need help with?</label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition bg-white"
                      >
                        <option value="" disabled>Select a service...</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Tell us a bit more (optional)</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Describe your situation..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition resize-none"
                      />
                    </div>

                    <button
                      onClick={handleSubmit}
                      className="w-full bg-navy text-white py-4 rounded-xl font-semibold text-base hover:bg-navy-700 transition-colors flex items-center justify-center gap-2 group"
                    >
                      Book Free Consultation
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>

                    <p className="text-xs text-gray-400 text-center">
                      No spam, no commitment. We'll reach out within a few hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                  >
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="font-display text-2xl font-bold text-navy mb-2">You're all set!</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      Thanks for reaching out. We'll be in touch within a few hours to schedule your free consultation.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
