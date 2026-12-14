import type { Shot as ShotData } from '../content/projects'
import './Shot.css'

/** Widths generated for each screenshot by scripts/capture-portfolio.mjs. */
export const SHOT_WIDTHS = { desktop: [720, 1440, 2400], mobile: [390, 780] } as const

export function shotSrcSet(shot: ShotData) {
  const widths = SHOT_WIDTHS[shot.device ?? 'desktop']
  return widths.map((w) => `${shot.src}-${w}.webp ${w}w`).join(', ')
}

export function shotSrc(shot: ShotData) {
  return `${shot.src}-${shot.device === 'mobile' ? 780 : 1440}.webp`
}

interface ShotProps {
  shot: ShotData
  sizes: string
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean
  caption?: boolean
  className?: string
}

/**
 * A real screenshot in a quiet browser or phone frame. The frame is drawn in
 * CSS so the screenshot itself is never altered.
 */
export function Shot({ shot, sizes, priority = false, caption = false, className = '' }: ShotProps) {
  const device = shot.device ?? 'desktop'
  return (
    <figure className={`shot shot--${device} ${className}`}>
      <div className="shot__frame">
        {device === 'desktop' && (
          <div className="shot__chrome" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        )}
        <img
          src={shotSrc(shot)}
          srcSet={shotSrcSet(shot)}
          sizes={sizes}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
        />
      </div>
      {caption && shot.caption && <figcaption className="shot__caption">{shot.caption}</figcaption>}
    </figure>
  )
}
