import { useEffect, useState } from 'react'

/** Tiny hash router — maps 1:1 to the spec target routes (e.g. #/quotes/quote-community).
 *  Hash routing keeps deep links working in any static preview without server rewrites. */
export function parseHash(): { path: string; query: URLSearchParams } {
  const raw = window.location.hash.replace(/^#/, '') || '/dashboard'
  const [pathPart, queryPart] = raw.split('?')
  return { path: pathPart || '/dashboard', query: new URLSearchParams(queryPart || '') }
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash)
  useEffect(() => {
    let prevPath = parseHash().path
    const onChange = () => {
      const next = parseHash(); setRoute(next)
      if (next.path !== prevPath) { prevPath = next.path; window.scrollTo({ top: 0 }) }
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const href = (path: string) => '#' + path
export const navigate = (path: string) => { window.location.hash = path }

/** Match `/projects/:id` style patterns. Returns params or null. */
export function match(pattern: string, path: string): Record<string, string> | null {
  const p = pattern.split('/').filter(Boolean)
  const a = path.split('/').filter(Boolean)
  if (p.length !== a.length) return null
  const params: Record<string, string> = {}
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(a[i])
    else if (p[i] !== a[i]) return null
  }
  return params
}
