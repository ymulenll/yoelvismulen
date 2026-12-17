import { Posts } from '../posts'
import { alternates, type PageProps } from '../../../lib/locale'
export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return { title: 'Blog', alternates: alternates(lang, '/blog') }
}
export default async function Blog({ params }: PageProps) {
  const { lang } = await params
  const es = lang === 'es'
  return (
    <>
      <h1>
        Blog<b>.</b>
      </h1>
      <p>
        {es
          ? 'Guías y notas sobre desarrollo web y la nube.'
          : 'Guides and notes on web development and cloud computing.'}
      </p>
      <Posts lang={lang} />
    </>
  )
}
