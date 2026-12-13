'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useState } from 'react'
import type { Lang } from '../../lib/locale'
export default function Navigation({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  const other = es ? 'en' : 'es'
  const path = usePathname()
  const router = useRouter()
  const [open, toggle] = useState(false)
  return (
    <header>
      <div className="wrap bar">
        <Link href={'/' + lang} className="brand" onClick={() => toggle(false)}>
          <b>&lt;ym/&gt;</b> Yoelvis Mulen
        </Link>
        <nav className={open ? 'open' : ''}>
          {Object.entries({
            '': es ? 'Inicio' : 'Home',
            '/blog': 'Blog',
            '/videos': 'Videos',
            '/about': es ? 'Sobre mí' : 'About',
          }).map(([url, name]) => (
            <Link
              key={url}
              href={'/' + lang + url}
              aria-current={
                (
                  url === ''
                    ? path === '/' + lang
                    : path.startsWith('/' + lang + url)
                )
                  ? 'page'
                  : undefined
              }
              onClick={() => toggle(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
        <button
          className="language"
          aria-label={es ? 'Switch to English' : 'Cambiar a español'}
          onClick={() => {
            document.cookie =
              'language=' + other + '; Path=/; Max-Age=31536000; SameSite=Lax'
            router.push(
              '/' +
                other +
                path.slice(3) +
                window.location.search +
                window.location.hash,
            )
          }}
        >
          <span data-active={!es}>EN</span>
          <span data-active={es}>ES</span>
        </button>
        <button
          aria-label={es ? 'Cambiar tema' : 'Change theme'}
          onClick={() => {
            const light = document.documentElement.classList.toggle('light')
            localStorage.theme = light ? 'light' : 'dark'
          }}
        >
          <Sun />
          <Moon />
        </button>
        <button
          className="menu"
          aria-label={es ? 'Menú' : 'Menu'}
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
