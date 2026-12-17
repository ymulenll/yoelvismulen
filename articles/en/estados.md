# TypeScript and the problem of impossible states

2026-12-12 | TypeScript | code

Can a search be loading, have failed and show results all at once? With three independent properties, TypeScript accepts that combination even if the interface has no way to display it.

```ts
type Search = {
  loading: boolean
  error?: string
  results?: string[]
}
```

If the design only allows one view at a time, we can express that rule with a discriminated union.

```ts
type Search =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; results: string[] }

function summary(search: Search): string {
  switch (search.status) {
    case 'idle': return 'Type to search'
    case 'loading': return 'Searching…'
    case 'error': return search.message
    case 'ready': return search.results.length + ' results'
  }
}
```

## Try adding a variant

Enable strict mode in the [TypeScript Playground](https://www.typescriptlang.org/play) and add an offline variant. The compiler will flag that the function could end without returning a string. You just found a screen you still need to design.

Notice that we can already represent zero results. It’s a ready state with an empty list. If you want to keep showing previous results while the next response is on its way, you can add a refreshing variant that includes that data. The structure follows your interface decisions.
