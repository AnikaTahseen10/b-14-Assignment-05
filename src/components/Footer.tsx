import Logo from './Logo'
import { scrollToSection } from '../utils/scroll'

interface FooterLink {
  label: string
  section?: string // scrolls to a section; otherwise it's a placeholder link
}

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Home', section: 'home' },
      { label: 'Technologies', section: 'technologies' },
      { label: 'Projects', section: 'projects' },
    ],
  },
  {
    title: 'Company',
    links: [
      
      { label: 'Careers' }, 
      { label: 'About', section: 'about' },         
      { label: 'Contact', section: 'contact' },
    ],
  },
  {
    title: 'Legal',
    links: [{ label: 'Privacy Policy' }, { label: 'Terms of Service' }],
  },
]

const socials = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

const FooterAnchor = ({ link }: { link: FooterLink }) => (
  <a
    href={link.section ? `#${link.section}` : '#'}
    onClick={(e) => {
      e.preventDefault()
      if (link.section) scrollToSection(link.section)
    }}
    className="text-xs text-slate-500 transition hover:text-pink-600"
  >
    {link.label}
  </a>
)

const Footer = () => (
  <footer className="border-t border-slate-100 bg-white">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-500">
            Curated tools, technologies, and resources for developers building
            modern software.
          </p>
          <div className="mt-5 flex gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-slate-700 transition hover:text-pink-600"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-900">
              {col.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <FooterAnchor link={link} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
        <p>© 2026 Dev Stack. All rights reserved.</p>
        <div className="flex gap-5">
          <FooterAnchor link={{ label: 'Privacy' }} />
          <FooterAnchor link={{ label: 'Terms' }} />
        </div>
      </div>
    </div>
  </footer>
)

export default Footer