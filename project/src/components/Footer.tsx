import { ArrowUp } from 'lucide-react';

const footerLinks = [
  {
    heading: 'Navigation',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Brand Identity', href: '#services' },
      { label: 'UI/UX Design', href: '#services' },
      { label: 'Illustration', href: '#services' },
      { label: 'Print Design', href: '#services' },
    ],
  },
  {
    heading: 'Social',
    links: [
      { label: 'Dribbble', href: '#' },
      { label: 'Behance', href: '#' },
      { label: 'Instagram', href: '#' },
      { label: 'LinkedIn', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
              <span className="text-lg font-semibold text-white tracking-tight">
                Aria<span className="text-primary-400">Studio</span>
              </span>
            </a>
            <p className="text-dark-500 text-sm leading-relaxed">
              Crafting visual identities that leave lasting impressions. Based in Portland, designing worldwide.
            </p>
          </div>

          {/* Link groups */}
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h4 className="text-sm font-semibold text-white mb-4">{group.heading}</h4>
              <ul className="space-y-2.5">
                {group.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-dark-500 hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-600">
            &copy; {new Date().getFullYear()} Aria Studio. All rights reserved.
          </p>
          <a
            href="#"
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-dark-500 hover:text-white hover:border-white/20 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
