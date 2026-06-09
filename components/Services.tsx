'use client'

import FadeIn from './FadeIn'

const services = [
  {
    icon: '📷',
    title: 'Camera Systems',
    description:
      'Professional security camera installation for your storefront, dining room, or back-of-house. Remote viewing from your phone included.',
    tags: ['HD & 4K', 'Remote access', 'Night vision'],
  },
  {
    icon: '🖥️',
    title: 'Computer Systems',
    description:
      'Setup, configuration, and maintenance of POS systems, desktops, and laptops tailored to your day-to-day operations.',
    tags: ['POS setup', 'Data backup', 'Ongoing support'],
  },
  {
    icon: '📶',
    title: 'Wi-Fi & Networking',
    description:
      'Fast, reliable wireless networks designed for your specific space. We eliminate dead zones and ensure coverage throughout.',
    tags: ['Guest networks', 'Dead zone fix', 'Speed boost'],
  },
  {
    icon: '🔌',
    title: 'Ethernet Cabling',
    description:
      'Structured cabling runs, patch panels, and clean professional installs. Built to commercial standards for lasting reliability.',
    tags: ['Cat6 cabling', 'Clean routing', 'Labeled & documented'],
  },
  {
    icon: '🗄️',
    title: 'Database Solutions',
    description:
      'Custom databases built around how your business actually works — inventory tracking, reservations, customer records, and more.',
    tags: ['Custom built', 'Easy to use', 'Cloud-ready'],
  },
  {
    icon: '⚙️',
    title: 'Software Integration',
    description:
      'Connect your apps, automate repetitive tasks, and get all your tools working together. Less manual work, fewer mistakes.',
    tags: ['API integrations', 'Automation', 'Training included'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="max-w-2xl mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">
            What we do
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2 mb-4">
            Everything your business
            <br />
            needs to run on tech.
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            From the cables in your walls to the software on your screen — we handle it all, so you never have to worry about tech again.
          </p>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={i * 0.08}>
              <div className="group h-full bg-white border border-gray-100 rounded-2xl p-6 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300">
                <div className="w-12 h-12 bg-navy/5 rounded-xl flex items-center justify-center text-2xl mb-5 group-hover:bg-navy/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-navy mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-navy/5 text-navy/60 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA below services */}
        <FadeIn className="mt-14 text-center">
          <p className="text-gray-400 text-sm mb-4">Not sure what you need? That's what the free consultation is for.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-navy text-white px-8 py-4 rounded-xl font-semibold hover:bg-navy-700 transition-colors"
          >
            Book Your Free Consultation →
          </a>
        </FadeIn>
      </div>
    </section>
  )
}
