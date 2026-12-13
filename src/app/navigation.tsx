'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useState } from 'react'
export default function Navigation() {
  const path = usePathname()
  const [open, toggle] = useState(false)
  return (
    <header>
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={() => toggle(false)}>
          <b>&lt;ym/&gt;</b> Yoelvis Mulen
        </Link>
        <nav className={open ? 'open' : ''}>
          {Object.entries({
            '/': 'Inicio',
            '/blog': 'Blog',
            '/videos': 'Videos',
            '/about': 'Sobre mí',
          }).map(([url, name]) => (
            <Link
              key={url}
              href={url}
              aria-current={
                (url === '/' ? path === url : path.startsWith(url))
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
          aria-label="Cambiar tema"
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
          aria-label="Menú"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
