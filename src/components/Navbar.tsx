import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { scrollToSection } from '../utils/scroll'

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Technologies', id: 'technologies' },
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

const Navbar = () => {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  // highlight the link of the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const go = (id: string) => {
    scrollToSection(id)
    setActive(id)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('home')
          }}
        >
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  go(link.id)
                }}
                className={`text-sm font-medium transition-colors hover:text-pink-600 ${
                  active === link.id ? 'text-pink-600' : 'text-slate-600'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 md:flex">
          <button className="text-sm font-medium text-slate-800 hover:text-pink-600">
            Sign In
          </button>
          <button className="btn-gradient rounded-full px-6 py-2.5 text-sm font-semibold">
            Sign Up
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-md p-2 text-slate-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 md:hidden">
          <ul className="flex flex-col gap-1 pt-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(link.id)
                  }}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    active === link.id ? 'bg-pink-50 text-pink-600' : 'text-slate-700'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-4 px-3">
            <button className="text-sm font-medium text-slate-800">Sign In</button>
            <button className="btn-gradient rounded-full px-6 py-2.5 text-sm font-semibold">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar