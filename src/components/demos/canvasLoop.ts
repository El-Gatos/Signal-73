/**
 * Shared plumbing for the project pages' 2D sketches: device-pixel sizing,
 * a frame loop that only runs while the canvas is on screen, and clean
 * disposal. `render` returns true while it still has motion to show.
 */
export type CanvasRender = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => boolean

export function runCanvas(canvas: HTMLCanvasElement, render: CanvasRender) {
  const ctx = canvas.getContext('2d')
  let raf = 0
  let visible = false
  let width = 0
  let height = 0

  const tick = (now: number) => {
    raf = 0
    if (!ctx || !visible || width === 0) return
    if (render(ctx, width, height, now / 1000)) raf = requestAnimationFrame(tick)
  }
  const request = () => {
    if (!raf && visible) raf = requestAnimationFrame(tick)
  }
  const resize = () => {
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    request()
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    if (visible) request()
    else if (raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  })
  visibilityObserver.observe(canvas)

  return {
    request,
    dispose() {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    },
  }
}

/** Pointer position over an element, 0–1 on each axis. */
export function relativePointer(event: PointerEvent, el: Element) {
  const rect = el.getBoundingClientRect()
  return {
    x: Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1),
    y: Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1),
  }
}
