import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const base = process.argv[2] || 'http://localhost:3000'
const domain = 'https://yoelvismulen.com'
async function read(path) {
  const response = await fetch(base + path, {
    signal: AbortSignal.timeout(30000),
  })
  assert.equal(response.status, 200, path)
  return response.text()
}
const sitemap = await read('/sitemap.xml')
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
)
const videos = JSON.parse(readFileSync('src/data/videoDetails.json', 'utf8'))
const index = await read('/llms.txt')
assert.ok((await read('/robots.txt')).includes(domain + '/sitemap.xml'))
assert.equal(new Set(paths).size, paths.length)
for (const lang of ['en', 'es']) {
  const urls = paths.filter((path) => path.startsWith('/' + lang + '/videos/'))
  assert.equal(urls.length, videos.length)
  const queue = paths.filter((path) => path.split('/')[1] === lang)
  for (const path of ['', '/about', '/blog', '/videos'])
    assert.ok(queue.includes('/' + lang + path))
  await Promise.all(
    Array.from({ length: 5 }, async () => {
      while (queue.length) {
        const path = queue.shift()
        const html = await read(path)
        assert.ok(
          html.includes('<html lang="' + lang + '"') && html.includes('<h1'),
          path,
        )
        for (const code of ['en', 'es'])
          assert.ok(
            html.toLowerCase().includes('hreflang="' + code + '"'),
            path,
          )
        if (urls.includes(path))
          assert.ok(
            html.includes('embed/' + videos[urls.indexOf(path)].id),
            path,
          )
        if (path.includes('/blog/')) {
          const md = '/markdown/' + lang + '/' + path.split('/').pop() + '.md'
          assert.ok(index.includes(domain + md), md)
          assert.ok((await read(md)).includes(domain + path), md)
          assert.ok(html.includes('BlogPosting'), path)
        }
      }
    }),
  )
}
console.log('Checked', paths.length, 'localized pages and crawler files')
