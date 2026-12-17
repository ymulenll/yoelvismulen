export const languages = ['en', 'es'] as const
export type Lang = (typeof languages)[number]
export type PageProps = { params: Promise<{ lang: Lang }> }
export const origin = 'https://yoelvismulen.com'
export function alternates(lang: Lang, path: string) {
  return {
    canonical: origin + '/' + lang + path,
    languages: {
      en: origin + '/en' + path,
      es: origin + '/es' + path,
      'x-default': origin + '/en' + path,
    },
  }
}
