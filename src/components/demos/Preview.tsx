import { useState, type ComponentType } from 'react'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { materials, services } from './excerpts.json'

function Options({ items, selected, choose, label }: {
  items: string[]; selected: string; choose: (value: string) => void; label: string
}) {
  return (
    <div role="group" aria-label={label} className="demo-options">
      {items.map(item => (
        <button key={item} type="button" aria-pressed={item === selected} onClick={() => choose(item)}>
          {item}
        </button>
      ))}
    </div>
  )
}

function ServiceIndex() {
  const [selected, choose] = useState(services[0]!.shortName)
  const service = services.find(item => item.shortName === selected)!
  return (
    <>
      <p>Pick a service from the index. This excerpt shows how the homeowner’s choice carries through to the request form.</p>
      <Options items={services.map(s => s.shortName)} selected={selected} choose={choose} label="Service index" />
      <div className="service-sample" aria-live="polite">
        <h3 className="decisions__title">{service.name}</h3>
        <p>{service.summary}</p>
        <p className="label">Request service · Preselected</p>
        <strong>{service.name}</strong>
      </div>
    </>
  )
}

function ProjectFilter() {
  const [selected, choose] = useState('All')
  const visible = materials.filter(m => selected === 'All' || m.type === selected)
  return (
    <>
      <p>Filter the fabrication index by type. Compare the metal and finish on each piece, even on a phone.</p>
      <Options items={['All', ...new Set(materials.map(m => m.type))]} selected={selected} choose={choose} label="Filter fabrication projects" />
      <ul className="metal-sample" aria-live="polite" aria-atomic="true">
        {visible.map(m => (
          <li key={m.name}>
            {m.src && <img src={m.src} alt={m.alt} loading="lazy" width="112" height="84" />}
            <div><h3>{m.name}</h3><p>{m.material} · {m.finish}</p></div>
          </li>
        ))}
      </ul>
    </>
  )
}

type Sketch = ComponentType<{ reducedMotion: boolean; label: string; accent: string }>

function LightStudy() {
  const [Sketch, setSketch] = useState<Sketch>()
  const [failed, setFailed] = useState(false)
  const reduced = useReducedMotion()
  async function open() {
    try {
      if (!document.createElement('canvas').getContext('2d') || !window.ResizeObserver) throw Error()
      const module = await import('./Refraction')
      setSketch(() => module.default)
    } catch {
      setFailed(true)
    }
  }
  return (
    <>
      <p>Inside PIVOT’s Refraction Field, a canvas sketch lets you move a lamp over three prisms. Use the pointer or the Lamp slider to see where the colours land.</p>
      <button type="button" className="button button--small" aria-expanded={!!Sketch}
        onClick={() => Sketch ? setSketch(undefined) : open()}>
        {Sketch ? 'Close light study' : 'Try the light study'}
      </button>
      {failed && !Sketch && <p role="status">The sketch couldn’t load. See the Refraction Field still below.</p>}
      {Sketch && <div className="light-study">
        <Sketch reducedMotion={reduced} label="Rays split into coloured bands as the lamp passes over three glass wedges." accent="#ff8600" />
      </div>}
    </>
  )
}

export function Preview({ slug }: { slug: string }) {
  return (
    <div className="case-demo">
      {slug === 'pivot' ? <LightStudy /> : slug === 'harlan-steel' ? <ProjectFilter /> : <ServiceIndex />}
    </div>
  )
}
