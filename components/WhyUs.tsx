'use client'

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import FadeIn from './FadeIn'

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20 })
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, motionVal, value])

  return (
    <motion.span ref={ref} className="font-display text-5xl font-extrabold text-navy">
      {display}
    </motion.span>
  )
}

const reasons = [
  {
    icon: '🤝',
    title: 'We speak plain English',
    description: 'No jargon, no upselling, no confusion. We explain what you need and why — and only recommend what makes sense for your business.',
  },
  {
    icon: '⚡',
    title: 'Fast response, every time',
    description: 'Most calls get a same-day response. Tech problems hurt your business — we move fast so you can get back to work.',
  },
  {
    icon: '📍',
    title: 'Local to NYC',
    description: "We're not a remote helpline. We're your neighbors — on-site when you need us, across all five boroughs and beyond.",
  },
  {
    icon: '🔒',
    title: 'Satisfaction guaranteed',
    description: "If something isn't right, we fix it. Simple as that. We stand behind every job we do.",
  },
]

export default function WhyUs() {
  return (
    <section id="why" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="max-w-2xl mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">
            Why Hudson Help Desk
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2 mb-4">
            We're not a big box store.
            <br />
            We're your tech neighbors.
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Big IT companies treat small businesses like afterthoughts. We built Hudson Help Desk specifically for the restaurants and shops that make New York City run.
          </p>
        </FadeIn>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { value: 500, suffix: '+', label: 'Businesses helped' },
            { value: 10, suffix: '+', label: 'Years in NYC' },
            { value: 24, suffix: 'hr', label: 'Response time' },
            { value: 100, suffix: '%', label: 'Satisfaction rate' },
          ].map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <FadeIn key={reason.title} delay={i * 0.08}>
              <div className="bg-white border border-gray-100 rounded-2xl p-6 flex gap-4 hover:shadow-md transition-shadow duration-300">
                <div className="w-11 h-11 bg-navy/5 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy text-base mb-1.5">{reason.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
