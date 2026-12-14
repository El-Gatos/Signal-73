import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/useReducedMotion'
import { markElements } from './SignalMark'
import './Carrier.css'

/**
 * The carrier: one line between a business and the people looking for it.
 *
 * On arrival the line is noise. It settles into a clean, calm line, and then
 * the studio's sign-off, 73 in Morse, travels along it from one end to the
 * other. A pointer near the line disturbs it; the disturbance fades. Reduced
 * motion, no JavaScript, or a failed canvas all show the same composition as
 * a still SVG.
 */

/** Morse "73" as keyed segments in units: [start, length]. */
const KEYED: [number, number][] = (() => {
  const seven = markElements.filter((e) => e.y === 0).map((e): [number, number] => [e.x, e.w])
  const three = markElements.filter((e) => e.y === 2).map((e): [number, number] => [e.x + 16, e.w])
  return [...seven, ...three]
})()
const MESSAGE_UNITS = 29

// Cheap, smooth 1D value noise.
function hash(n: number) {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}
function noise(x: number) {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  return hash(i) * (1 - u) + hash(i + 1) * u - 0.5
}

/** Height of the keyed pulse at position u along the message, 0..1. */
function keyAt(u: number) {
  for (const [start, len] of KEYED) {
    if (u >= start && u <= start + len) {
      const edge = Math.min(u - start, start + len - u)
      return Math.min(1, edge / 0.12)
    }
  }
  return 0
}

export function Carrier() {
  const reduced = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !wrap || !ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let visible = true
    const start = performance.now()
    const pointer = { x: -9999, y: -9999, energy: 0 }

    const style = getComputedStyle(wrap)
    const ink = style.getPropertyValue('--carrier-ink').trim() || '#121413'
    const signal = style.getPropertyValue('--carrier-signal').trim() || '#ea4a1f'

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
      if (visible && !raf) raf = requestAnimationFrame(frame)
    })
    io.observe(canvas)

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const near = y > -60 && y < rect.height + 60
      if (near) {
        const moved = Math.hypot(x - pointer.x, y - pointer.y)
        pointer.energy = Math.min(1, pointer.energy + moved / 260)
      }
      pointer.x = x
      pointer.y = y
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const onVisibility = () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(frame)
    }
    document.addEventListener('visibilitychange', onVisibility)

    function frame(now: number) {
      raf = 0
      if (!visible || document.hidden || !ctx) return
      const t = (now - start) / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const mid = height / 2
      const pad = 6
      const x0 = pad
      const x1 = width - pad
      const span = x1 - x0
      // Noise settles over the first ~2.4 s.
      const settle = Math.max(0, 1 - t / 2.4)
      const settleEase = settle * settle * (3 - 2 * settle)
      pointer.energy *= 0.94

      // Static: specks that fade as the signal clears.
      if (settleEase > 0.01) {
        ctx.fillStyle = ink
        const specks = Math.floor(width / 3)
        for (let i = 0; i < specks; i++) {
          const sx = hash(i + Math.floor(t * 24) * 0.37) * width
          const sy = mid + (hash(i * 3.1 + Math.floor(t * 24)) - 0.5) * height * 0.9
          ctx.globalAlpha = settleEase * 0.35 * hash(i * 7.7)
          ctx.fillRect(sx, sy, 1.4, 1.4)
        }
        ctx.globalAlpha = 1
      }

      // The message travels once every period, after the line has settled.
      const period = 7
      const travel = 4.2
      const local = t - 2.2
      const phase = local > 0 ? (local % period) / travel : -1
      const pulseH = Math.min(18, height * 0.14)
      const msgLen = Math.min(span * (width < 640 ? 0.72 : 0.42), 460)
      const unitPx = msgLen / MESSAGE_UNITS
      const head = x0 - msgLen + phase * (span + msgLen)

      const amp = height * 0.26 * settleEase
      ctx.lineWidth = 1.5
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'

      const yAt = (x: number) => {
        let y = mid
        if (amp > 0.1) y += noise(x * 0.09 + t * 9) * amp + noise(x * 0.41 - t * 15) * amp * 0.45
        if (pointer.energy > 0.002) {
          const d = x - pointer.x
          const falloff = Math.exp(-(d * d) / (2 * 70 * 70))
          y += noise(x * 0.12 + t * 12) * 60 * pointer.energy * falloff
        }
        return y
      }

      // Carrier line.
      ctx.strokeStyle = ink
      ctx.beginPath()
      for (let x = x0; x <= x1; x += 2) {
        const y = yAt(x)
        if (x === x0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Keyed message, drawn in signal colour over the carrier.
      if (phase >= 0 && phase <= 1) {
        ctx.strokeStyle = signal
        ctx.lineWidth = 2.25
        ctx.beginPath()
        let drawing = false
        for (let x = Math.max(x0, head); x <= Math.min(x1, head + msgLen); x += 1) {
          const k = keyAt((x - head) / unitPx)
          // Fade in and out at the ends of the line.
          const endFade = Math.min(1, (x - x0) / 40, (x1 - x) / 40)
          if (k > 0) {
            const y = yAt(x) - k * pulseH * Math.max(0, endFade)
            if (!drawing) {
              ctx.moveTo(x, yAt(x))
              drawing = true
            }
            ctx.lineTo(x, y)
          } else if (drawing) {
            ctx.lineTo(x, yAt(x))
            drawing = false
          }
        }
        ctx.stroke()
      }

      // Terminals at both ends.
      for (const x of [x0, x1]) {
        ctx.fillStyle = x === x1 && phase > 0.92 && phase < 1.05 ? signal : ink
        ctx.beginPath()
        ctx.arc(x, yAt(x), 4, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(frame)
    }
    wrap.classList.add('is-live')
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
      wrap.classList.remove('is-live')
    }
  }, [reduced])

  return (
    <div className="carrier" ref={wrapRef} aria-hidden="true">
      <span className="carrier__end carrier__end--from label">You</span>
      <div className="carrier__stage">
        <StillCarrier />
        <canvas ref={canvasRef} className="carrier__canvas" />
      </div>
      <span className="carrier__end carrier__end--to label">Your customers</span>
    </div>
  )
}

/** The settled composition: a calm line with the message mid-flight. */
function StillCarrier() {
  const W = 1000
  const H = 120
  const mid = H / 2
  const pad = 6
  const unit = 13
  const msgStart = W / 2 - (MESSAGE_UNITS * unit) / 2
  let d = `M${pad} ${mid}`
  for (const [start, len] of KEYED) {
    const a = msgStart + start * unit
    const b = a + len * unit
    d += ` L${a} ${mid} L${a} ${mid - 16} L${b} ${mid - 16} L${b} ${mid}`
  }
  d += ` L${W - pad} ${mid}`
  return (
    <svg className="carrier__still" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <line x1={pad} y1={mid} x2={W - pad} y2={mid} className="carrier__still-line" vectorEffect="non-scaling-stroke" />
      <path d={d} className="carrier__still-key" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
