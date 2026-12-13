import { siGithub, siYoutube, siX, siReact, siTypescript } from 'simple-icons'
import { ArrowUpRight, Cloud } from 'lucide-react'
import Image from 'next/image'
function Icon({ icon }: { icon: { path: string } }) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d={icon.path} />
    </svg>
  )
}
export function Social({ full = false }) {
  return (
    <div className={full ? 'networks' : 'social'}>
      {[
        [siGithub, 'https://github.com/ymulenll'],
        [siYoutube, 'https://www.youtube.com/yoelvism'],
        [siX, 'https://x.com/ymulenll'],
      ].map(
        ([icon, url]) =>
          typeof icon !== 'string' &&
          typeof url === 'string' && (
            <a key={url} href={url} aria-label={icon.title}>
              <Icon icon={icon} />
              {full && (
                <>
                  {icon.title}
                  <ArrowUpRight />
                </>
              )}
            </a>
          ),
      )}
    </div>
  )
}
export function Portrait() {
  return (
    <div className="orbit">
      <div className="photo">
        <Image
          src="/profile.png"
          alt="Yoelvis Mulen con su teclado"
          width={450}
          height={450}
          priority
        />
      </div>
      <span>
        <Icon icon={siReact} />
      </span>
      <span>
        <Icon icon={siTypescript} />
      </span>
      <span>
        <Cloud />
      </span>
    </div>
  )
}
