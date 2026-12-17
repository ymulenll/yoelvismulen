import { Fragment } from 'react'
import {
  legacyVideoTarget,
  getAllYouTubeVideoSlugs,
  getYouTubeVideoData,
} from '../../../../lib/videos'
import Chapter from './Chapter'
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
        id="video-player"
        allow="autoplay"
        title={v.title}
        src={`https://www.youtube-nocookie.com/embed/${v.id}?enablejsapi=1&playsinline=1`}
        allowFullScreen
      />
      {v.descriptionTags.map((t) => (
        <Link key={t} href={'/' + lang + '/videos?tags=' + t}>
          {' '}
          #{t}{' '}
        </Link>
      ))}
      <p lang="es" style={{ whiteSpace: 'pre-wrap' }}>
        {v.description.split(/(\n)/).map((line, index) => {
          const chapter =
            /^([ \t]*(?:[-*•][ \t]*)?)((?:\d+:[0-5]\d|\d+):[0-5]\d)(?=\s+\S)/.exec(
              line,
            )
          const rest = chapter ? line.slice(chapter[0].length) : line
          return (
            <Fragment key={index}>
              {chapter && (
                <>
                  {chapter[1]}
                  <Chapter time={chapter[2]} />
                </>
              )}
              {rest.split(/(https?:\/\/\S+)/).map((s, i) =>
                i % 2 ? (
                  <a key={i} href={s}>
                    {s}
                  </a>
                ) : (
                  s
                ),
              )}
            </Fragment>
          )
        })}
      </p>
    </article>
  )
}
