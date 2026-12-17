# When to skip useEffect in a React search box

2026-12-11 | React | web

Your video catalog is already loaded and you want to filter it as the user types. Where should you store the filtered list?

If you store both the text and the filtered list in state, you have to keep them in sync whenever the text changes. An effect that updates the list after rendering can briefly show results from the previous search.

## Calculate the list during render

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
      Search
      <input value={query}
        onChange={e => setQuery(e.target.value)} />
      {visible.length} results
    </label>
  )
}
```

Try changing the collection from the parent component without touching the search box. The counter updates because the render uses the current titles and text. You also don’t need a special case for clearing the field. Every string contains the empty string.

## What if the list grows?

Measure the cost of filtering on a representative device. If it’s high, you can memoize the calculation with useMemo and the dependencies titles and term. That saves work when other props change, but each new search term still requires a filter.

Querying a server introduces other decisions, such as canceling pending requests. Now there’s an external system to synchronize with. The [React guide to effects](https://react.dev/learn/you-might-not-need-an-effect) explains that distinction.
