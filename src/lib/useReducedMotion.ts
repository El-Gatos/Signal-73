import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

function subscribe(callback: () => void) {
  const list = window.matchMedia(query)
  list.addEventListener('change', callback)
  return () => list.removeEventListener('change', callback)
}

/** True when the visitor asks for reduced motion. Server render assumes reduced. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  )
}
