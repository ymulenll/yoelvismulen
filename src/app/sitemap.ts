import { languages, alternates } from '../lib/locale'
import { posts } from '../lib/posts'
import { getAllYouTubeVideoSlugs } from '../lib/videos'
export default function sitemap() {
  return languages.flatMap((lang) =>
    [
      '',
      '/about',
      '/blog',
      '/videos',
      ...posts.filter((p) => p.lang === lang).map((p) => '/blog/' + p.slug),
      ...getAllYouTubeVideoSlugs().map((slug) => '/videos/' + slug),
    ].map((path) => {
      const { canonical, languages } = alternates(lang, path)
      return { url: canonical, alternates: { languages } }
    }),
  )
}
