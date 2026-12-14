import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { relativePointer, runCanvas } from './canvasLoop'

/*
 * Adapted from PIVOT’s ProjectSketches.tsx. The lamp moves only on input.
 */

interface SketchProps {
  reducedMotion: boolean
  label: string
}

function SketchSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  accent,
}: {
  label: ReactNode
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  accent: string
}) {
  const id = useId()
  return (
    <div className="lamp">
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ accentColor: accent }}
      />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Refraction Field: one lamp, three wedges, light split on the floor          */
/* -------------------------------------------------------------------------- */

type Vec = { x: number; y: number }

const WEDGES: ReadonlyArray<ReadonlyArray<[number, number]>> = [
  [[0.27, 0.42], [0.37, 0.66], [0.18, 0.66]],
  [[0.5, 0.36], [0.59, 0.62], [0.43, 0.6]],
  [[0.74, 0.44], [0.83, 0.64], [0.66, 0.66]],
]

/** Exaggerated dispersion so the split reads at this size. */
const SPECTRUM: ReadonlyArray<{ index: number; color: string }> = [
  { index: 1.42, color: '#ff6f8e' },
  { index: 1.5, color: '#8ee6cf' },
  { index: 1.58, color: '#8f84ff' },
]

function rayHit(o: Vec, d: Vec, a: Vec, b: Vec): number {
  const ex = b.x - a.x
  const ey = b.y - a.y
  const den = d.x * ey - d.y * ex
  if (Math.abs(den) < 1e-9) return Infinity
  const t = ((a.x - o.x) * ey - (a.y - o.y) * ex) / den
  const u = ((a.x - o.x) * d.y - (a.y - o.y) * d.x) / den
  return t > 1e-4 && u >= 0 && u <= 1 ? t : Infinity
}

export default function RefractionSketch({ reducedMotion, label, accent }: SketchProps & { accent: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [lamp, setLamp] = useState(0.2)
  const state = useRef({ lamp: 0.2, target: 0.2, request: () => {} })

  useEffect(() => {
    state.current.target = lamp
    state.current.request()
  }, [lamp])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const s = state.current
    const loop = runCanvas(canvas, (ctx, w, h) => {
      s.lamp += (s.target - s.lamp) * (reducedMotion ? 1 : 0.08)
      const lampPos = { x: w * s.lamp, y: h * 0.1 }
      const floorY = h * 0.86
      const wedges = WEDGES.map((wedge) => wedge.map(([x, y]) => ({ x: x * w, y: y * h })))

      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(228, 243, 238, 0.18)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, floorY)
      ctx.lineTo(w, floorY)
      ctx.stroke()

      ctx.globalCompositeOperation = 'lighter'
      const rays = 240
      for (const { index, color } of SPECTRUM) {
        const air = new Path2D()
        const glass = new Path2D()
        const lit = new Path2D()
        for (let r = 0; r < rays; r++) {
          const angle = Math.PI * (0.12 + (r / (rays - 1)) * 0.76)
          let o = { ...lampPos }
          let d = { x: Math.cos(angle), y: Math.sin(angle) }
          let inside = -1
          let touchedGlass = false
          for (let bounce = 0; bounce < 8; bounce++) {
            let best = Infinity
            let edge: [Vec, Vec] | null = null
            let owner = -1
            for (let wi = 0; wi < wedges.length; wi++) {
              for (let e = 0; e < 3; e++) {
                const a = wedges[wi]![e]!
                const b = wedges[wi]![(e + 1) % 3]!
                const t = rayHit(o, d, a, b)
                if (t < best) {
                  best = t
                  edge = [a, b]
                  owner = wi
                }
              }
            }
            if (!edge) {
              if (d.y > 0) {
                const t = (floorY - o.y) / d.y
                const end = { x: o.x + d.x * t, y: floorY }
                const path = touchedGlass ? glass : air
                path.moveTo(o.x, o.y)
                path.lineTo(end.x, end.y)
                if (touchedGlass && end.x > 0 && end.x < w) lit.rect(end.x - 1.5, floorY - 1, 3, 2.5)
              }
              break
            }
            const [a, b] = edge
            const hit = { x: o.x + d.x * best, y: o.y + d.y * best }
            const path = inside >= 0 || touchedGlass ? glass : air
            path.moveTo(o.x, o.y)
            path.lineTo(hit.x, hit.y)
            // Outward normal of the struck edge.
            const centre = wedges[owner]!.reduce((acc, p) => ({ x: acc.x + p.x / 3, y: acc.y + p.y / 3 }), { x: 0, y: 0 })
            let nx = -(b.y - a.y)
            let ny = b.x - a.x
            const len = Math.hypot(nx, ny)
            nx /= len
            ny /= len
            if ((hit.x - centre.x) * nx + (hit.y - centre.y) * ny < 0) {
              nx = -nx
              ny = -ny
            }
            const entering = inside < 0
            const eta = entering ? 1 / index : index
            if (!entering) {
              nx = -nx
              ny = -ny
            }
            const cosi = -(d.x * nx + d.y * ny)
            const k = 1 - eta * eta * (1 - cosi * cosi)
            if (k < 0) {
              d = { x: d.x + 2 * cosi * nx, y: d.y + 2 * cosi * ny }
            } else {
              const f = eta * cosi - Math.sqrt(k)
              d = { x: eta * d.x + f * nx, y: eta * d.y + f * ny }
              inside = entering ? owner : -1
            }
            touchedGlass = true
            o = hit
          }
        }
        ctx.strokeStyle = color
        ctx.globalAlpha = 0.07
        ctx.stroke(air)
        ctx.globalAlpha = 0.26
        ctx.stroke(glass)
        ctx.fillStyle = color
        ctx.globalAlpha = 0.7
        ctx.fill(lit)
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'

      for (const wedge of wedges) {
        ctx.beginPath()
        wedge.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
        ctx.closePath()
        ctx.fillStyle = 'rgba(228, 243, 238, 0.05)'
        ctx.fill()
        ctx.strokeStyle = 'rgba(228, 243, 238, 0.45)'
        ctx.stroke()
      }
      const glow = ctx.createRadialGradient(lampPos.x, lampPos.y, 0, lampPos.x, lampPos.y, 26)
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(lampPos.x, lampPos.y, 26, 0, Math.PI * 2)
      ctx.fill()

      return Math.abs(s.target - s.lamp) > 0.0005
    })
    s.request = loop.request
    const onMove = (event: PointerEvent) => {
      const x = Math.min(Math.max(relativePointer(event, canvas).x, 0.04), 0.96)
      s.target = x
      setLamp(Math.round(x * 100) / 100)
      loop.request()
    }
    canvas.addEventListener('pointermove', onMove)
    return () => {
      canvas.removeEventListener('pointermove', onMove)
      loop.dispose()
      s.request = () => {}
    }
  }, [reducedMotion])

  return (
    <div>
      <canvas ref={canvasRef} role="img" aria-label={label}  />
      <SketchSlider
        label="Lamp"
        value={lamp}
        min={0.04}
        max={0.96}
        step={0.01}
        onChange={(value) => {
          setLamp(value)
        }}
        accent={accent}
      />
    </div>
  )
}

