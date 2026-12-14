import { CtaBand } from '../components/CtaBand'
import { PageHead } from '../components/PageHead'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../content/projects'
import './Work.css'

export default function Work() {
  return (
    <>
      <PageHead label="Work" title="Range, on purpose.">
        <p>
          Find a plumber, compare metal finishes or explore a studio’s work in three dimensions. Each site starts with a different reason to visit.
        </p>
        <p className="work-disclosure">
          Three self-initiated concepts for fictional businesses, designed and built by Signal 73.
        </p>
      </PageHead>
      <section className="section project-list" aria-label="Case studies">
        <div className="wrap project-list__items">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} layout="row" headingLevel="h2" />
          ))}
        </div>
      </section>
      <CtaBand title="Want this kind of care on your website?" />
    </>
  )
}
