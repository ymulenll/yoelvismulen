# TypeScript y el problema de los estados imposibles

2026-12-12 | TypeScript | code

¿Puede una búsqueda estar cargando, haber fallado y tener resultados al mismo tiempo? Con tres propiedades independientes, TypeScript acepta esa combinación aunque la interfaz no sepa dibujarla.

```ts
type Search = {
  loading: boolean
  error?: string
  results?: string[]
}
```

Si el diseño solo permite mostrar una vista cada vez, podemos expresar esa regla con una unión discriminada.

```ts
type Search =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; results: string[] }

function summary(search: Search): string {
  switch (search.status) {
    case 'idle': return 'Escribe para buscar'
    case 'loading': return 'Buscando…'
    case 'error': return search.message
    case 'ready': return search.results.length + ' resultados'
  }
}
```

## Prueba a añadir una variante

Activa strict en el [Playground de TypeScript](https://www.typescriptlang.org/play) y añade una variante con el estado offline. El compilador marcará que la función podría terminar sin devolver una cadena. Acabas de encontrar una pantalla pendiente de diseñar.

Observa que cero resultados ya tiene representación. Es un estado ready con una lista vacía. Si en cambio quieres mostrar resultados anteriores mientras llega la siguiente respuesta, puedes añadir una variante refreshing que incluya esos datos. La estructura sigue las decisiones de la interfaz.
