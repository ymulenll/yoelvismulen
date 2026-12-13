import { languages, origin } from '../../lib/locale'
import { posts } from '../../lib/posts'
export const dynamic = 'force-static'
export function GET() {
  return new Response(
    [
      '# Yoelvis Mulen',
      '',
      '> Software developer writing about web development, TypeScript and AWS in English and Spanish. Videos are in Spanish.',
      ...languages.flatMap((lang) => [
        '',
        '## ' + (lang === 'en' ? 'English' : 'Español'),
        '',
        '- [Yoelvis Mulen](' + origin + '/' + lang + '/about)',
        '- [Videos](' + origin + '/' + lang + '/videos)',
        ...posts
          .filter((p) => p.lang === lang)
          .map(
            (p) =>
              '- [' +
              p.title +
              '](' +
              origin +
              '/markdown/' +
              lang +
              '/' +
              p.slug +
              '.md)',
          ),
      ]),
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
}
