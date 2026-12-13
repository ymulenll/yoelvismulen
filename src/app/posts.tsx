import { posts } from '../lib/posts'
import Link from 'next/link'
import { Clock3, ArrowUpRight } from 'lucide-react'
export function Info({ post: p }: { post: (typeof posts)[number] }) {
  return (
    <small>
      {new Date(p.date).toLocaleDateString('es', {
        dateStyle: 'medium',
        timeZone: 'UTC',
      })}{' '}
      · <Clock3 size={14} />
      {p.minutes} min
    </small>
  )
}
export function Posts({ limit }: { limit?: number }) {
  return (
    <div className="cards">
      {posts.slice(0, limit).map((p) => (
        <Link className="card" key={p.slug} href={'/blog/' + p.slug}>
          <div className={'cover ' + p.art}>
            <label>{p.topic}</label>
          </div>
          <section>
            <h3>{p.title}</h3>
            <Info post={p} />
            <ArrowUpRight />
          </section>
        </Link>
      ))}
    </div>
  )
}
