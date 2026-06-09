export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white/50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">H</span>
            </div>
            <span className="font-display font-bold text-white text-lg tracking-tight">
              Hudson <span className="text-accent-light">Help Desk</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {['Services', 'Why Us', 'Reviews', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Phone */}
          <a href="tel:2125550198" className="text-sm hover:text-white transition-colors">
            📞 (212) 555-0198
          </a>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© {year} Hudson Help Desk. All rights reserved.</p>
          <p>Serving NYC · Brooklyn · Queens · Bronx · Staten Island · Manhattan · Long Island · Westchester · NJ</p>
        </div>
      </div>
    </footer>
  )
}
