import { useState } from 'react'
import { CtaBand } from '../components/CtaBand'
import { PageHead } from '../components/PageHead'
import { SignalMark } from '../components/SignalMark'
import './About.css'

export default function About() {
  const [turned, setTurned] = useState(false)
  return (
    <>
      <PageHead label="About" title={<>Technology that keeps the <span className="serif">human</span> in it.</>}>
        <p>
          Signal 73 is an independent studio that designs and develops websites. We think a good website works like a good
          conversation: it’s clear, it’s considerate, and you come away knowing exactly what to do next.
        </p>
      </PageHead>

      <section className="section on-ink" aria-labelledby="name-title">
        <div className="wrap name-story">
          <div className="name-story__text" data-reveal>
            <p className="label muted">The name</p>
            <h2 id="name-title" className="display name-story__title">
              Why a web studio signs off like a radio operator.
            </h2>
            <div className="prose name-story__prose">
              <p>
                <strong>Signal</strong> is the part of a transmission that means something: the message that makes it through the
                noise. That’s what a website should be for a business.
              </p>
              <p>
                <strong>73</strong> is how amateur radio operators have ended conversations for well over a century. It means{' '}
                <em className="serif">best regards</em>. Two strangers, maybe thousands of miles apart, connected by technology,
                signing off like people.
              </p>
              <p>That balance is the job: use the technology well, and never lose the person on the other end.</p>
            </div>
          </div>

          <figure className="mark-study" data-reveal>
            <div className="mark-study__stage">
              <span className={`mark-study__digit mark-study__digit--top label${turned ? ' is-turned' : ''}`} aria-hidden="true">
                {turned ? '3' : '7'}
              </span>
              <SignalMark className={`mark-study__mark${turned ? ' is-turned' : ''}`} />
              <span className={`mark-study__digit mark-study__digit--bottom label${turned ? ' is-turned' : ''}`} aria-hidden="true">
                {turned ? '7' : '3'}
              </span>
            </div>
            <figcaption className="mark-study__caption">
              <p>
                Our mark is 73 in Morse code: dash dash dot dot dot, then dot dot dot dash dash. Set on two lines, it reads the same
                when you turn it around. The message is identical from either end, which is how communication should work.
              </p>
              <button type="button" className="button button--ghost button--small" aria-pressed={turned} onClick={() => setTurned((v) => !v)}>
                {turned ? 'Turn it back' : 'Turn it around'}
              </button>
              <p className="visually-hidden" aria-live="polite">
                {turned ? 'The mark is turned 180 degrees. It looks exactly the same; the 3 is now on top.' : ''}
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="believe-title">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <p className="label muted">How we work</p>
            <h2 id="believe-title" className="display">
              A few things we hold to.
            </h2>
          </div>
          <dl className="beliefs">
            <div data-reveal>
              <dt>Clear beats clever.</dt>
              <dd className="muted">
                A distinctive website is worthless if a customer can’t find your phone number. We push the identity as far as it
                will go, and never at the expense of being understood.
              </dd>
            </div>
            <div data-reveal>
              <dt>Every business deserves its own voice.</dt>
              <dd className="muted">
                A plumber, a steel fabricator and an art studio should not share a template. We find what makes each one particular
                and build the site around it.
              </dd>
            </div>
            <div data-reveal>
              <dt>Accessible means everyone.</dt>
              <dd className="muted">
                Keyboard users, screen-reader users, people with slow phones or motion sensitivity: they are all customers. We design
                and test for them from the start.
              </dd>
            </div>
            <div data-reveal>
              <dt>A useful first conversation.</dt>
              <dd className="muted">
                If what you need is a clearer service page and a better way to request a quote, that’s where we’ll start.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section rule-top" aria-labelledby="studio-title">
        <div className="wrap studio">
          <div data-reveal>
            <p className="label muted">BEHIND THE SIGNAL</p>
            <h2 id="studio-title" className="display studio__title">
              One studio. <span className="serif">A direct line.</span>
            </h2>
          </div>
          <div className="prose studio__prose" data-reveal>
            <p>
              I'm the founder of Signal 73, an independent web design and development studio built on a simple belief: a good website should do more than look good. It should have a purpose.
            </p>
            <p>
              I started Signal 73 to create websites that feel intentional, reflect the businesses behind them, and make it easier for people to connect. No recycled templates, unnecessary complexity, or design decisions made just to follow a trend.
            </p>
            <p>
              I believe the best work comes from understanding what makes a business different, paying attention to the details, and keeping communication straightforward.
            </p>
            <p>
              Signal 73 is small by design. When you work with me, you're speaking directly with the person bringing your website to life.
            </p>
            <p><strong>Good work. Clear communication. Best regards.</strong></p>
          </div>
        </div>
      </section>

      <CtaBand title="Let’s start a conversation." body="Tell us about your business and where your website falls short. We’ll take it from there." />
    </>
  )
}
