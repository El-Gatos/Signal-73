import { Link } from 'react-router'
import { Carrier } from '../components/Carrier'
import './NotFound.css'

export default function NotFound() {
  return (
    <section className="not-found wrap" aria-labelledby="nf-title">
      <p className="label muted">Error 404</p>
      <h1 id="nf-title" className="display not-found__title">
        No signal <span className="serif">here.</span>
      </h1>
      <p className="lead not-found__lead">
        This page doesn’t exist, or it moved. Everything else is still coming through clearly.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="button" viewTransition>
          Back to the home page
        </Link>
        <Link to="/work" className="button button--ghost" viewTransition>
          See the work
        </Link>
      </div>
      <div className="not-found__carrier">
        <Carrier />
      </div>
    </section>
  )
}
