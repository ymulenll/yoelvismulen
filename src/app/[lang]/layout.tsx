import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import '../../global.css'
import Navigation from './navigation'
import { Social } from './social'
import { languages, type PageProps } from '../../lib/locale'
import { notFound } from 'next/navigation'
export function generateStaticParams() {
  return languages.map((lang) => ({ lang }))
}
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return {
    title: {
      default:
        lang === 'en'
          ? 'Yoelvis Mulen | Web development and AWS'
          : 'Yoelvis Mulen | Desarrollo web y AWS',
      template: '%s | Yoelvis Mulen',
    },
    description:
      lang === 'en'
        ? 'Articles and Spanish videos about web development, TypeScript and AWS by Yoelvis Mulen.'
        : 'Artículos y videos en español sobre desarrollo web, TypeScript y AWS por Yoelvis Mulen.',
  }
}
export default async function Layout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (lang !== 'es' && lang !== 'en') notFound()
  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.className='light'}catch{}",
          }}
        />
        <Navigation lang={lang} />
        <main className="wrap">{children}</main>
        <footer className="wrap">
          © {new Date().getFullYear()} Yoelvis Mulen
          <Social />
        </footer>
      </body>
    </html>
  )
}
