import fs from 'node:fs'
import path from 'node:path'
const dir = path.join(process.cwd(), 'articles')
export const posts = fs
  .readdirSync(dir)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const raw = fs
      .readFileSync(path.join(dir, file), 'utf8')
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
      slug: file.slice(0, -3),
      title,
      date,
      topic,
      art,
      body,
      minutes: Math.ceil(body.split(/\s+/).length / 200),
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))
