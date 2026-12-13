import {
  legacyVideoTarget,
  getAllYouTubeVideoSlugs,
  getYouTubeVideoData,
} from '../../../../lib/videos'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { alternates, type Lang } from '../../../../lib/locale'
type Props = { params: Promise<{ lang: Lang; slug: string }> }
export function generateStaticParams() {
  return getAllYouTubeVideoSlugs().map((slug) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params
  return {
    alternates: alternates(lang, '/videos/' + slug),
    title: getYouTubeVideoData((await params).slug)?.title,
  }
}
export default async function Video({ params }: Props) {
  const { slug, lang } = await params
  const v = getYouTubeVideoData(slug)
  if (!v) {
    const target = legacyVideoTarget(slug)
    if (target) permanentRedirect('/' + lang + '/videos/' + target)
    notFound()
  }
  return (
    <article>
      <Link href={'/' + lang + '/videos'}>← Videos</Link>
      <p>{lang === 'es' ? 'Video en español' : 'Video in Spanish'}</p>
      <h1 lang="es">{v.title}</h1>
      <iframe
        title={v.title}
        src={'https://www.youtube-nocookie.com/embed/' + v.id}
        allowFullScreen
      />
      {v.descriptionTags.map((t) => (
        <Link key={t} href={'/' + lang + '/videos?tags=' + t}>
          {' '}
          #{t}{' '}
        </Link>
      ))}
      <p lang="es" style={{ whiteSpace: 'pre-wrap' }}>
        {v.description.split(/(https?:\/\/\S+)/).map((s, i) =>
          i % 2 ? (
            <a key={i} href={s}>
              {s}
            </a>
          ) : (
            s
          ),
        )}
      </p>
    </article>
  )
}
