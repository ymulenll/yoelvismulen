import {
  legacyVideoTarget,
  getAllYouTubeVideoSlugs,
  getYouTubeVideoData,
} from '../../../lib/videos'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return getAllYouTubeVideoSlugs().map((slug) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  return { title: getYouTubeVideoData((await params).slug)?.title }
}
export default async function Video({ params }: Props) {
  const { slug } = await params
  const v = getYouTubeVideoData(slug)
  if (!v) {
    const target = legacyVideoTarget(slug)
    if (target) permanentRedirect('/videos/' + target)
    notFound()
  }
  return (
    <article>
      <Link href="/videos">← Videos</Link>
      <h1>{v.title}</h1>
      <iframe
        title={v.title}
        src={'https://www.youtube-nocookie.com/embed/' + v.id}
        allowFullScreen
      />
      {v.descriptionTags.map((t) => (
        <Link key={t} href={'/videos?tags=' + t}>
          {' '}
          #{t}{' '}
        </Link>
      ))}
      <p style={{ whiteSpace: 'pre-wrap' }}>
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
