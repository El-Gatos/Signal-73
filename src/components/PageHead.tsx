import type { ReactNode } from 'react'
import './PageHead.css'

interface PageHeadProps {
  label: string
  title: ReactNode
  children?: ReactNode
}

/** The opening of every inner page: a mono label, a large title, a lead. */
export function PageHead({ label, title, children }: PageHeadProps) {
  return (
    <header className="page-head">
      <div className="wrap">
        <p className="label page-head__label">{label}</p>
        <h1 className="display page-head__title">{title}</h1>
        {children && <div className="page-head__lead">{children}</div>}
      </div>
    </header>
  )
}
