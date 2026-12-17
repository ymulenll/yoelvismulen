import { Portrait, Social } from '../social'
import Link from 'next/link'
import { alternates, type PageProps } from '../../../lib/locale'
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return {
    title: lang === 'es' ? 'Sobre mí' : 'About',
    alternates: alternates(lang, '/about'),
  }
}
export default async function About({ params }: PageProps) {
  const { lang } = await params
  const es = lang === 'es'
  return (
    <div className="hero">
      <div>
        <strong>{es ? 'Sobre mí' : 'About me'}</strong>
        <h1>
          Yoelvis Mulen<b>.</b>
        </h1>
        {es ? (
          <>
            <p>
              Soy desarrollador de software y creo contenido en español. Me
              gusta enseñar con ejemplos que puedas abrir, modificar y probar
              por tu cuenta.
            </p>
            <p>
              En mis <Link href={'/' + lang + '/videos'}>videos</Link> recorro
              el camino desde la programación web hasta la infraestructura en
              AWS. En el <Link href={'/' + lang + '/blog'}>blog</Link> dejo por
              escrito las decisiones detrás del código.
            </p>
          </>
        ) : (
          <>
            <p>
              I’m a software developer who teaches through examples you can
              open, change and run yourself.
            </p>
            <p>
              My <Link href="/en/videos">videos in Spanish</Link> cover
              everything from web development to AWS infrastructure. On the{' '}
              <Link href="/en/blog">blog</Link>, I explain the decisions behind
              the code.
            </p>
          </>
        )}
        <h2>{es ? 'Mis redes' : 'Find me online'}</h2>
        <Social full />
      </div>
      <Portrait />
    </div>
  )
}
