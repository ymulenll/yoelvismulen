import { NextRequest, NextResponse } from 'next/server'

function preferred(header: string) {
  const entries = header
    .toLowerCase()
    .split(',')
    .map((entry) => {
      const [tag, q = '1'] = entry.trim().split(/\s*;\s*q=/)
      return { lang: tag.split('-')[0], weight: Number(q) }
    })
  return (
    entries
      .filter((e) => e.weight > 0 && (e.lang === 'es' || e.lang === 'en'))
      .sort((a, b) => b.weight - a.weight)[0]?.lang ?? 'en'
  )
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  const saved = request.cookies.get('language')?.value
  const lang =
    saved === 'es' || saved === 'en'
      ? saved
      : preferred(request.headers.get('accept-language') ?? '')
  url.pathname = '/' + lang + (url.pathname === '/' ? '' : url.pathname)
  const response = NextResponse.redirect(url)
  response.headers.set('Cache-Control', 'private, no-store')
  response.headers.set('Vary', 'Cookie, Accept-Language')
  return response
}
export const config = {
  matcher: ['/', '/blog/:path*', '/about', '/videos/:path*'],
}
