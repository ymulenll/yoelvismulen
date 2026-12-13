import { posts } from '../../../lib/posts'
import { Info } from '../../posts'
import Markdown from 'react-markdown'
import Link from 'next/link'
import { notFound } from 'next/navigation'
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}
async function find({ params }: Props) {
  const { slug } = await params
  return posts.find((p) => p.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const p = await find(props)
  return { title: p.title, description: p.body.split('\n')[0] }
}
export default async function Post(props: Props) {
  const p = await find(props)
  return (
    <article>
      <Link href="/blog">← Blog</Link>
      <h1>{p.title}</h1>
      <Info post={p} />
      <Markdown>{p.body}</Markdown>
      <hr />
      <Link href="/about">Sobre Yoelvis Mulen →</Link>
    </article>
  )
}
