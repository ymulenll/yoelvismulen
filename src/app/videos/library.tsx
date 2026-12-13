'use client'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
export default function Library({
  tags,
  videos,
}: {
  tags: string[]
  videos: {
    id: string
    title: string
    slug: string
    image: string
    duration: string
    descriptionTags: string[]
  }[]
}) {
  const tag = useSearchParams().get('tags')
  const [query, set] = useState('')
  const filtered = videos.filter(
    (v) =>
      (!tag || v.descriptionTags.includes(tag)) &&
      v.title.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <input
        type="search"
        aria-label="Buscar videos"
        placeholder="Buscar videos…"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <details>
        <summary>
          {tag ? '#' + tag : 'Filtrar por tema'} · {filtered.length} videos
        </summary>
        <Link href="/videos">Todos </Link>
        {tags.map((t) => (
          <Link key={t} href={'/videos?tags=' + t}>
            {' '}
            #{t}{' '}
          </Link>
        ))}
      </details>
      {tag && <Link href="/videos">Quitar filtro ×</Link>}
      <div className="cards">
        {filtered.map((v) => (
          <Link key={v.id} href={'/videos/' + v.slug} className="card">
            <Image src={v.image} unoptimized alt="" width={320} height={180} />
            <section>
              <h3>{v.title}</h3>
              <small>{v.duration}</small>
            </section>
          </Link>
        ))}
      </div>
      {!filtered.length && (
        <p>Sin resultados. Prueba con otro tema o término.</p>
      )}
    </>
  )
}
