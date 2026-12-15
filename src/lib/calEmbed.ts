/**
 * Cal.com's inline embed, loaded on demand.
 *
 * This is Cal.com's own embed loader (the queueing `Cal` stub from their
 * embed snippet), written out so nothing from app.cal.com is requested until
 * `mountCalInline` is first called. The stub queues calls; embed.js replays
 * them once it arrives.
 */

const EMBED_SRC = 'https://app.cal.com/embed/embed.js'
const ORIGIN = 'https://app.cal.com'

type CalFn = ((...args: unknown[]) => void) & {
  q?: unknown[][]
  ns?: Record<string, CalFn>
  loaded?: boolean
}

declare global {
  interface Window {
    Cal?: CalFn
  }
}

export type CalEvent = 'linkReady' | 'linkFailed'
type Listener = (event: CalEvent) => void

const initialised = new Set<string>()
const listeners = new Map<string, Set<Listener>>()

/** Cal.com's loader stub: installs window.Cal and injects embed.js once. */
function installStub(): CalFn {
  if (window.Cal) return window.Cal
  const push = (api: CalFn, args: unknown[]) => {
    api.q = api.q || []
    api.q.push(args)
  }
  const cal: CalFn = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = {}
      cal.q = cal.q || []
      const script = document.createElement('script')
      script.src = EMBED_SRC
      script.async = true
      script.addEventListener('error', () => notifyAll('linkFailed'))
      document.head.appendChild(script)
      cal.loaded = true
    }
    if (args[0] === 'init') {
      const namespace = args[1]
      if (typeof namespace === 'string') {
        const api: CalFn = function (...a: unknown[]) {
          push(api, a)
        }
        api.q = []
        cal.ns![namespace] = cal.ns![namespace] || api
        push(cal.ns![namespace], args)
        push(cal, ['initNamespace', namespace])
      } else {
        push(cal, args)
      }
      return
    }
    push(cal, args)
  }
  window.Cal = cal
  return cal
}

function notifyAll(event: CalEvent) {
  for (const set of listeners.values()) for (const fn of set) fn(event)
}

function namespaceApi(Cal: CalFn, namespace: string): CalFn {
  const api = Cal.ns?.[namespace]
  if (!api) throw new Error(`Cal.com namespace "${namespace}" was not initialised`)
  return api
}

interface MountOptions {
  namespace: string
  calLink: string
  element: HTMLElement
  onEvent: Listener
}

/**
 * Renders the booker into `element`. Safe to call again after a client-side
 * navigation remounts the page. Returns a function that stops listening.
 */
export function mountCalInline({ namespace, calLink, element, onEvent }: MountOptions): () => void {
  const Cal = installStub()
  if (!listeners.has(namespace)) listeners.set(namespace, new Set())
  const own = listeners.get(namespace)!
  own.add(onEvent)

  if (!initialised.has(namespace)) {
    initialised.add(namespace)
    Cal('init', namespace, { origin: ORIGIN })
    const api = namespaceApi(Cal, namespace)
    for (const action of ['linkReady', 'linkFailed'] as const) {
      api('on', { action, callback: () => own.forEach((fn) => fn(action)) })
    }
    api('ui', {
      theme: 'light',
      layout: 'month_view',
      hideEventTypeDetails: false,
      cssVarsPerTheme: {
        light: {
          'cal-brand': '#121413',
          'cal-brand-text': '#f3f0ea',
        },
      },
    })
  }

  namespaceApi(Cal, namespace)('inline', {
    elementOrSelector: element,
    calLink,
    config: { layout: 'month_view', theme: 'light' },
  })

  return () => {
    own.delete(onEvent)
  }
}
