import type { CSSProperties } from 'react'

/**
 * The Signal 73 mark: "73" in Morse code, set on two rows.
 *
 *   7  ▬ ▬ • • •
 *   3  • • • ▬ ▬
 *
 * Turned 180°, the mark is unchanged: 7 becomes 3, and 3 becomes 7. The same
 * message reads the same from either end, which is the whole idea of the
 * studio. Built on a 1-unit grid: dot 1u, dash 3u, gaps 1u, rows 1u apart.
 */

type Element = { x: number; w: number }

const ROW_7: Element[] = [
  { x: 0, w: 3 },
  { x: 4, w: 3 },
  { x: 8, w: 1 },
  { x: 10, w: 1 },
  { x: 12, w: 1 },
]
const ROW_3: Element[] = ROW_7.map(({ x, w }) => ({ x: 13 - x - w, w })).reverse()

/** Elements in transmission order: the 7 first, then the 3. */
export const markElements = [
  ...ROW_7.map((e) => ({ ...e, y: 0 })),
  ...ROW_3.map((e) => ({ ...e, y: 2 })),
]

interface SignalMarkProps {
  className?: string
  title?: string
}

export function SignalMark({ className, title }: SignalMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 13 3"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
      focusable="false"
    >
      {markElements.map((e, i) => (
        <rect
          key={i}
          className="mark-el"
          style={{ '--i': i } as CSSProperties}
          x={e.x}
          y={e.y}
          width={e.w}
          height={1}
          rx={0.5}
        />
      ))}
    </svg>
  )
}
