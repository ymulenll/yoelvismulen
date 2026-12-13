import { getYouTubeVideos, getAllDescriptionTagsMap } from '../../lib/videos'
import Library from './library'
import { Suspense } from 'react'
export const metadata = { title: 'Videos' }
export default function Videos() {
  return (
    <>
      <h1>
        Videos<b>.</b>
      </h1>
      <Suspense>
        <Library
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
