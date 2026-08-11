'use client'

import { navLinks } from '@/data/navigation'
import { useViewMode } from '@/components/theme/ViewModeContext'

const socials = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Eeslie',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/ranzgerard.silvestre',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ranz-gerard-silvestre',
  },
]

function SocialIcon({ id }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': true,
  }

  switch (id) {
    case 'github':
      return (
        <svg {...common}>
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.32.1-2.75 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.43.2 2.49.1 2.75.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M13.5 22v-8.1h2.72l.41-3.17H13.5V8.7c0-.92.25-1.54 1.57-1.54h1.68V4.32c-.29-.04-1.29-.12-2.45-.12-2.42 0-4.08 1.48-4.08 4.2v2.34H7.7v3.17h2.52V22h3.28Z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...common}>
          <path d="M6.94 8.5H3.75V20h3.19V8.5ZM5.34 7.05a1.85 1.85 0 1 0 0-3.7 1.85 1.85 0 0 0 0 3.7ZM20.25 20h-3.18v-5.6c0-1.34-.48-2.25-1.68-2.25-.92 0-1.46.62-1.7 1.21-.09.21-.11.51-.11.8V20H10.4s.04-10.2 0-11.5h3.18v1.63c.42-.65 1.18-1.58 2.88-1.58 2.1 0 3.79 1.38 3.79 4.34V20Z" />
        </svg>
      )
    default:
      return null
  }
}

export default function Contact() {
  const { isDark } = useViewMode()

  if (isDark) {
    return (
      <footer id="contact" className="bg-[#050505] py-12 md:py-16">
        <div className="site-padding">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-serif text-sm italic text-white/55">Chat with me</p>
              <a
                href="mailto:ranzgsilvestre@gmail.com"
                className="mt-3 inline-flex max-w-full items-center gap-3 break-all rounded-full bg-white/10 px-4 py-2.5 text-sm text-white transition hover:bg-white/15"
              >
                ranzgsilvestre@gmail.com
              </a>
            </div>
            <div>
              <p className="font-serif text-sm italic text-white/55">Connect on socials</p>
              <ul className="mt-3 flex flex-wrap items-center gap-2.5">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav
            className="mt-8 flex flex-wrap items-center justify-end gap-4 border-t border-white/15 pt-5 text-sm tracking-[0.02em] text-white/45"
            aria-label="Footer"
          >
            <ul className="flex flex-wrap gap-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    )
  }

  return (
    <footer id="contact" className="bg-[#f7f7f5] py-10 md:py-12">
      <div className="site-padding">
        <h2 className="display-section max-w-none text-balance text-[clamp(1.45rem,3.6cqw,2.75rem)] text-stone-900 lg:whitespace-nowrap">
          Pushing my limits through curiosity
        </h2>

        <div className="mt-7 grid gap-6 border-t border-stone-200 pt-7 md:grid-cols-2 md:gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-stone-400">Chat with me</p>
            <a
              href="mailto:ranzgsilvestre@gmail.com"
              className="mt-1.5 block break-all font-serif text-lg tracking-[0.02em] text-stone-900 underline-offset-4 hover:underline md:text-xl"
            >
              ranzgsilvestre@gmail.com
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-stone-400">Connect on socials</p>
            <ul className="mt-3 flex flex-wrap items-center gap-2.5">
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition hover:border-stone-500 hover:bg-stone-900 hover:text-white"
                  >
                    <SocialIcon id={social.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav
          className="mt-8 flex flex-wrap items-center justify-end gap-4 border-t border-stone-200 pt-5 text-sm tracking-[0.02em] text-stone-500"
          aria-label="Footer"
        >
          <ul className="flex flex-wrap gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-stone-900">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
