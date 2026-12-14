import { Link } from 'react-router'
import { primaryNav, site } from '../content/site'
import { SignalMark } from './SignalMark'
import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer on-ink">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__intro">
            <SignalMark className="site-footer__mark" />
            <p className="site-footer__statement">
              Signal 73 is an independent studio that designs and builds websites for businesses that want to be understood.
            </p>
          </div>

          <nav aria-label="Footer" className="site-footer__col">
            <h2 className="label muted">Pages</h2>
            <ul>
              <li><Link to="/">Home</Link></li>
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li><Link to="/contact">Start a project</Link></li>
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="label muted">Contact</h2>
            <ul>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              <li>
                <Link to="/contact">Project inquiry form</Link>
              </li>
              {site.location && <li className="muted">{site.location}</li>}
            </ul>
          </div>
        </div>

        <div className="sign-off">
          <p className="sign-off__number" aria-hidden="true">
            73
          </p>
          <div className="sign-off__text">
            <p className="serif sign-off__regards">Best regards.</p>
            <p className="muted">
              In amateur radio, <span lang="en">“73”</span> is how operators sign off: best regards. It’s how every conversation with
              us ends, too.
            </p>
          </div>
        </div>

        <div className="site-footer__base">
          <p>© {year} Signal 73</p>
          <nav aria-label="Legal">
            <ul className="site-footer__legal">
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li><Link to="/terms">Terms of use</Link></li>
            </ul>
          </nav>
          <p className="muted">Designed and built in-house.</p>
        </div>
      </div>
    </footer>
  )
}
