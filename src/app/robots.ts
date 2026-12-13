import { origin } from '../lib/locale'
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: origin + '/sitemap.xml',
  }
}
