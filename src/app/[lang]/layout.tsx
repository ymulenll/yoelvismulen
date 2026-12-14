import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import '../../global.css'
import Navigation from './navigation'
import { Social } from './social'
import { languages, type PageProps } from '../../lib/locale'
import { notFound } from 'next/navigation'
import Script from 'next/script'

const gtmId = 'GTM-NCPFZXF'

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
  // Keep preview and local traffic out of production analytics.
  const enableAnalytics = process.env.VERCEL_ENV === 'production'
  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        {enableAnalytics && (
          <>
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
              }}
            />
            <Script id="google-tag-manager" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
            </Script>
          </>
        )}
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
