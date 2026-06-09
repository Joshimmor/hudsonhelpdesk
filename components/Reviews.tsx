'use client'

import FadeIn from './FadeIn'

const reviews = [
  {
    name: 'Maria Santos',
    business: 'Santos Kitchen, Queens',
    rating: 5,
    text: "GothamIT — now Hudson Help Desk — set up our entire camera system and POS network in one day. They were professional, fast, and actually explained what they were doing. I can check my cameras from my phone anywhere. Total lifesaver.",
    initial: 'MS',
  },
  {
    name: 'James Thornton',
    business: 'Thornton & Associates, Midtown',
    rating: 5,
    text: "We had terrible Wi-Fi across our whole office floor. They came in, assessed the space, and within a week we had rock-solid coverage in every corner. The difference was night and day.",
    initial: 'JT',
  },
  {
    name: 'Linda Kim',
    business: 'Kim\'s Boutique, Brooklyn',
    rating: 5,
    text: "They built us a custom inventory database that saves us hours every single week. These guys actually listen to what you need instead of pushing some generic solution. Highly recommend.",
    initial: 'LK',
  },
  {
    name: 'Roberto Diaz',
    business: 'Diaz Tapas Bar, Bronx',
    rating: 5,
    text: "Called them on a Friday when our network went down before a busy weekend. They were on-site within two hours and had everything fixed. That kind of response is unheard of.",
    initial: 'RD',
  },
  {
    name: 'Amy Chen',
    business: 'Chen Nails & Spa, Staten Island',
    rating: 5,
    text: "Super friendly, never talked down to me about tech stuff. Set up our booking software integration and trained my whole staff. Will use them for everything going forward.",
    initial: 'AC',
  },
  {
    name: 'Marcus Webb',
    business: 'Webb Hardware, Long Island City',
    rating: 5,
    text: "Ran ethernet cabling through our whole warehouse. Clean, professional job — labeled everything and left the place spotless. Fair pricing too. These guys are the real deal.",
    initial: 'MW',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="max-w-2xl mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">
            Client reviews
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2 mb-4">
            Real NYC businesses.
            <br />
            Real results.
          </h2>
          <p className="text-gray-500 text-lg">Don't take our word for it.</p>
        </FadeIn>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <FadeIn key={review.name} delay={i * 0.07}>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 h-full flex flex-col">
                <Stars count={review.rating} />
                <p className="text-gray-600 text-sm leading-relaxed mt-3 mb-5 flex-1 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-navy rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {review.initial}
                  </div>
                  <div>
                    <p className="text-navy font-semibold text-sm">{review.name}</p>
                    <p className="text-gray-400 text-xs">{review.business}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Mid-page CTA */}
        <FadeIn className="mt-14">
          <div className="bg-navy rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to join them?
              </h3>
              <p className="text-white/60">Free consultation, no commitment. We'll come to you.</p>
            </div>
            <a
              href="#contact"
              className="flex-shrink-0 bg-white text-navy px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              Book Free Consultation →
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
