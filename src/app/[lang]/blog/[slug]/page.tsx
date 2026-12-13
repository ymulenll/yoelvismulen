import { posts } from '../../../../lib/posts'
import { Info } from '../../posts'
import Markdown from 'react-markdown'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { alternates, type Lang, origin } from '../../../../lib/locale'
type Props = { params: Promise<{ lang: Lang; slug: string }> }
export function generateStaticParams({ params }: { params: { lang: string } }) {
  return posts
    .filter((p) => p.lang === params.lang)
    .map(({ slug }) => ({ slug }))
}
async function find({ params }: Props) {
  const { slug, lang } = await params
  return posts.find((p) => p.slug === slug && p.lang === lang) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const p = await find(props)
  return {
    alternates: alternates(p.lang, '/blog/' + p.slug),
    title: p.title,
    description: p.body.split('\n')[0],
  }
}
export default async function Post(props: Props) {
  const p = await find(props)
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: p.title,
            datePublished: p.date,
            inLanguage: p.lang,
            url: origin + '/' + p.lang + '/blog/' + p.slug,
            author: {
              '@type': 'Person',
              name: 'Yoelvis Mulen',
              url: origin + '/' + p.lang + '/about',
            },
          }).replace(/</g, '\\u003c'),
        }}
      />
      <Link href={'/' + p.lang + '/blog'}>← Blog</Link>
      <h1>{p.title}</h1>
      <Info post={p} />
      <Markdown>{p.body}</Markdown>
      <hr />
      <Link href={'/' + p.lang + '/about'}>
        {p.lang === 'es' ? 'Sobre' : 'About'} Yoelvis Mulen →
      </Link>
    </article>
  )
}
