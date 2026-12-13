import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import '../global.css'
import Navigation from './navigation'
import { Social } from './social'
export const metadata = {
  title: {
    default: 'Yoelvis Mulen | Desarrollo web y AWS',
    template: '%s | Yoelvis Mulen',
  },
  description:
    'Artículos y videos en español sobre desarrollo web, TypeScript y AWS por Yoelvis Mulen.',
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.className='light'}catch{}",
          }}
        />
        <Navigation />
        <main className="wrap">{children}</main>
        <footer className="wrap">
          © {new Date().getFullYear()} Yoelvis Mulen
          <Social />
        </footer>
      </body>
    </html>
  )
}
