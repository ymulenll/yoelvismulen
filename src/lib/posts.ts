import fs from 'node:fs'
import path from 'node:path'
import { languages } from './locale'
const dir = path.join(process.cwd(), 'articles')
export const posts = languages
  .flatMap((lang) =>
    fs
      .readdirSync(path.join(dir, lang))
      .filter((file) => file.endsWith('.md'))
      .map((file) => {
        const raw = fs
          .readFileSync(path.join(dir, lang, file), 'utf8')
          .replaceAll('\r', '')
        const [, title, date, topic, art, body] =
          raw.match(
            /^# (.+)\n\n(\d{4}-\d\d-\d\d) \| (.+) \| (cloud|web|code)\n\n([\s\S]+)/,
          ) ?? []
        if (
          !body ||
          !/^[-a-z0-9]+\.md$/.test(file) ||
          !Number.isFinite(Date.parse(date))
        )
          throw Error('Revisa el formato de ' + file)
        return {
          lang,
          slug: file.slice(0, -3),
          title,
          date,
          topic,
          art,
          body,
          minutes: Math.ceil(body.split(/\s+/).length / 200),
        }
      }),
  )
  .sort((a, b) => b.date.localeCompare(a.date))

for (const post of posts) {
  if (
    !posts.some((other) => other.slug === post.slug && other.lang !== post.lang)
  )
    throw Error('Missing translation for ' + post.slug)
}
