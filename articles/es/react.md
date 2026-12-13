# Cuándo evitar useEffect en un buscador de React

2026-12-11 | React | web

Un catálogo de videos ya está cargado y quieres filtrarlo al escribir. ¿Dónde deberías guardar la lista filtrada?

Si guardas el texto y también la lista filtrada en el estado, cada cambio del texto exige sincronizar ambos valores. Un efecto que actualiza la lista después del render puede mostrar por un instante resultados de la búsqueda anterior.

## Calcula la lista durante el render

```tsx
import { useState } from 'react'

export function Catalog({ titles }: { titles: string[] }) {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const visible = titles.filter(title =>
    title.toLowerCase().includes(term)
  )

  return (
    <label>
      Buscar
      <input value={query}
        onChange={e => setQuery(e.target.value)} />
      {visible.length} resultados
    </label>
  )
}
```

Prueba a cambiar la colección desde el componente padre sin tocar el buscador. El contador se actualiza porque el render usa los títulos actuales y el texto actual. Tampoco necesitas un caso especial para borrar el campo. Toda cadena contiene la cadena vacía.

## ¿Y si la lista crece?

Mide el coste del filtro en un dispositivo representativo. Si es alto, puedes memorizar el cálculo con useMemo y las dependencias titles y term. Eso ahorra trabajo cuando cambian otras propiedades, pero cada término nuevo sigue requiriendo un filtro.

Consultar un servidor introduce otras decisiones, como cancelar peticiones pendientes. Ahí ya hay un sistema externo con el que sincronizarse. La [guía de efectos de React](https://es.react.dev/learn/you-might-not-need-an-effect) explica esa distinción.
