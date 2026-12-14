import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import type { Project } from '../content/projects'
import { Shot } from './Shot'
import './ProjectCard.css'

interface ProjectCardProps {
  project: Project
  /** "feature" spans the full width; "row" is the editorial list on /work. */
  layout?: 'feature' | 'row'
  headingLevel?: 'h2' | 'h3'
}

export function ProjectCard({ project, layout = 'feature', headingLevel = 'h3' }: ProjectCardProps) {
  const Heading = headingLevel
  return (
    <article className={`project-card project-card--${layout}`} style={{ '--tone': project.tone } as CSSProperties} data-reveal>
      <Link to={`/work/${project.slug}`} className="project-card__link" viewTransition>
        <div className="project-card__media">
          <Shot shot={project.cover} sizes="(min-width: 1100px) 60vw, 92vw" />
        </div>
        <div className="project-card__body">
          <p className="label project-card__meta">
            <span className="project-card__tone" aria-hidden="true" />
            {project.sector}
          </p>
          <Heading className="project-card__title display">{project.name}</Heading>
          <p className="project-card__summary">{project.summary}</p>
          <ul className="project-card__tags" aria-label="Disciplines">
            {project.disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <span className="project-card__cta">Read the case study</span>
        </div>
      </Link>
    </article>
  )
}
