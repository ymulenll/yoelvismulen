import { Posts } from '../posts'
export const metadata = { title: 'Blog' }
export default function Blog() {
  return (
    <>
      <h1>
        Blog<b>.</b>
      </h1>
      <p>Guías y notas sobre desarrollo web y la nube.</p>
      <Posts />
    </>
  )
}
