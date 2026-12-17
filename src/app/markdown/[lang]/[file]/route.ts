import { origin } from '../../../../lib/locale'
import { posts } from '../../../../lib/posts'
export const dynamic = 'force-static'
export function generateStaticParams() {
  return posts.map((p) => ({ lang: p.lang, file: p.slug + '.md' }))
}
export async function GET(
  _: Request,
  { params }: { params: Promise<{ lang: string; file: string }> },
) {
  const { lang, file } = await params
  const p = posts.find((p) => p.lang === lang && file === p.slug + '.md')
  if (!p) return new Response(null, { status: 404 })
  const url = origin + '/' + lang + '/blog/' + p.slug
  return new Response(
    ['# ' + p.title, '', 'Yoelvis Mulen · ' + p.date, '', url, '', p.body].join(
      '\n',
    ),
    {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Content-Language': lang,
        Link: '<' + url + '>; rel="canonical"',
      },
    },
  )
}
