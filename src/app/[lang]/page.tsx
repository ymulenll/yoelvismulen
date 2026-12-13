import Link from 'next/link'
import { ArrowRight, BookOpen, CirclePlay } from 'lucide-react'
import { Portrait, Social } from './social'
import { Posts } from './posts'
import { alternates, type PageProps } from '../../lib/locale'
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return { alternates: alternates(lang, '') }
}
export default async function Home({ params }: PageProps) {
  const { lang } = await params
  const es = lang === 'es'
  return (
    <>
      <div className="hero">
        <div>
          <strong>{es ? 'Hola, soy' : 'Hi, I’m'}</strong>
          <h1>
            Yoelvis Mulen<b>.</b>
          </h1>
          <h2>
            {es
              ? 'Desarrollador de software y creador de contenido'
              : 'Software developer and content creator'}
          </h2>
          <p>
            {es
              ? 'Comparto lo que aprendo sobre desarrollo web, TypeScript y AWS en artículos y videos en español.'
              : 'I share what I learn about web development, TypeScript and AWS through articles and Spanish-language videos.'}
          </p>
          <div className="actions">
            <Link href={'/' + lang + '/blog'}>
              <BookOpen />
              {es ? 'Leer el blog' : 'Read the blog'}
            </Link>
            <Link href={'/' + lang + '/videos'}>
              <CirclePlay />
              {es ? 'Ver videos' : 'Watch videos'}
            </Link>
          </div>
          <Social />
        </div>
        <Portrait />
      </div>
      <div className="heading">
        <h2>{es ? 'Últimos artículos' : 'Latest articles'}</h2>
        <Link href={'/' + lang + '/blog'}>
          {es ? 'Ver todos' : 'View all'} <ArrowRight />
        </Link>
      </div>
      <Posts lang={lang} limit={3} />
    </>
  )
}
