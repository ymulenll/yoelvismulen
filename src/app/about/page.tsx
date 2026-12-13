import { Portrait, Social } from '../social'
import Link from 'next/link'
export const metadata = { title: 'Sobre mí' }
export default function About() {
  return (
    <div className="hero">
      <div>
        <strong>Sobre mí</strong>
        <h1>
          Yoelvis Mulen<b>.</b>
        </h1>
        <p>
          Soy desarrollador de software y creo contenido en español. Me gusta
          enseñar con ejemplos que puedas abrir, modificar y probar por tu
          cuenta.
        </p>
        <p>
          En mis <Link href="/videos">videos</Link> recorro el camino desde la
          programación web hasta la infraestructura en AWS. En el{' '}
          <Link href="/blog">blog</Link> dejo por escrito las decisiones detrás
          del código.
        </p>
        <h2>Mis redes</h2>
        <Social full />
      </div>
      <Portrait />
    </div>
  )
}
