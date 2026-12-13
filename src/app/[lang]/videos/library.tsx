'use client'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
export default function Library({
  lang,
  tags,
  videos,
}: {
  lang: 'en' | 'es'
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
  const es = lang === 'es'
  const base = '/' + lang + '/videos'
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
        aria-label={es ? 'Buscar videos' : 'Search videos'}
        placeholder={es ? 'Buscar videos…' : 'Search videos…'}
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <details>
        <summary>
          {tag ? '#' + tag : es ? 'Filtrar por tema' : 'Filter by topic'} ·{' '}
          {filtered.length} videos
        </summary>
        <Link href={base}>{es ? 'Todos' : 'All'} </Link>
        {tags.map((t) => (
          <Link key={t} href={base + '?tags=' + t}>
            {' '}
            #{t}{' '}
          </Link>
        ))}
      </details>
      {tag && (
        <Link href={base}>{es ? 'Quitar filtro' : 'Clear filter'} ×</Link>
      )}
      <div className="cards">
        {filtered.map((v) => (
          <Link key={v.id} href={base + '/' + v.slug} className="card">
            <Image src={v.image} unoptimized alt="" width={320} height={180} />
            <section>
              <h3 lang="es">{v.title}</h3>
              <small>{v.duration}</small>
            </section>
          </Link>
        ))}
      </div>
      {!filtered.length && (
        <p>
          {es
            ? 'Sin resultados. Prueba con otro tema o término.'
            : 'No results. Try another topic or search term.'}
        </p>
      )}
    </>
  )
}
