import Link from 'next/link'
import { ArrowRight, BookOpen, CirclePlay } from 'lucide-react'
import { Portrait, Social } from './social'
import { Posts } from './posts'
export default function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <strong>Hola, soy</strong>
          <h1>
            Yoelvis Mulen<b>.</b>
          </h1>
          <h2>Desarrollador de software y creador de contenido</h2>
          <p>
            Comparto lo que aprendo sobre desarrollo web, TypeScript y AWS en
            artículos y videos en español.
          </p>
          <div className="actions">
            <Link href="/blog">
              <BookOpen />
              Leer el blog
            </Link>
            <Link href="/videos">
              <CirclePlay />
              Ver videos
            </Link>
          </div>
          <Social />
        </div>
        <Portrait />
      </div>
      <div className="heading">
        <h2>Últimos artículos</h2>
        <Link href="/blog">
          Ver todos <ArrowRight />
        </Link>
      </div>
      <Posts limit={3} />
    </>
  )
}
