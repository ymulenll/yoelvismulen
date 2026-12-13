import { getYouTubeVideos, getAllDescriptionTagsMap } from '../../../lib/videos'
import Library from './library'
import { Suspense } from 'react'
import { alternates, type PageProps } from '../../../lib/locale'
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return { title: 'Videos', alternates: alternates(lang, '/videos') }
}
export default async function Videos({ params }: PageProps) {
  const { lang } = await params
  const es = lang === 'es'
  return (
    <>
      <h1>
        Videos<b>.</b>
      </h1>
      <p>
        {es
          ? 'Todos los videos están en español.'
          : 'All videos are in Spanish.'}
      </p>
      <Suspense>
        <Library
          lang={lang}
          tags={Object.keys(getAllDescriptionTagsMap())}
          videos={getYouTubeVideos().map(
            ({ id, title, slug, descriptionTags, thumbnails, duration }) => ({
              id,
              title,
              slug,
              descriptionTags,
              image: thumbnails.medium.url,
              duration: duration.slice(2).toLowerCase(),
            }),
          )}
        />
      </Suspense>
    </>
  )
}
