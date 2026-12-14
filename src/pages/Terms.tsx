import { Link } from 'react-router'
import { Confirm, ContactRoute, LegalPage, type LegalSection } from '../components/Legal'
import { projects } from '../content/projects'

const questions = [
  <>Who legally owns and operates the website (your name or a registered business)? These terms name “Signal 73” until you confirm.</>,
  <>Which law governs these terms, and where would disputes be heard? This is left blank on purpose. Do not publish without it, or without deciding to leave it out.</>,
  <>Do you own, or hold licenses for, everything on the site: the text, the Morse “73” mark, illustrations, the concept brands and the screenshots? Did anyone else (a contractor, an AI tool, stock assets) contribute work whose terms you need to reflect?</>,
  <>Have you checked that the concept business names (Good Neighbor Plumbing Co., Harlan Steel, PIVOT) don’t conflict with real businesses or trademarks?</>,
  <>The disclaimer and limitation-of-liability sections are generic. A lawyer should check that they are enforceable where you operate.</>,
  <>Should the terms say how you will announce changes, beyond updating the date on this page?</>,
]

const sections: LegalSection[] = [
  {
    id: 'scope',
    title: 'About these terms',
    body: (
      <>
        <p>
          These terms cover your use of the signal73.com website: browsing its pages and using its inquiry form. By using the site, you
          agree to them.
        </p>
        <p>
          <strong>They do not cover client work.</strong> Any design or development project is covered only by a separate written
          agreement between Signal 73 and the client. Sending an inquiry doesn’t create a client relationship, a contract or an obligation
          for either of us. Descriptions of our services on this website are general information, not offers. Scope, timing and price are
          agreed in writing for each project.
        </p>
      </>
    ),
  },
  {
    id: 'owner',
    title: 'Who runs this website',
    body: (
      <p>
        This website is owned and operated by Signal 73, an independent web design and development studio.{' '}
        <Confirm>the legal name of the person or business behind Signal 73</Confirm>
      </p>
    ),
  },
  {
    id: 'use',
    title: 'Using the website',
    body: (
      <>
        <p>
          You’re welcome to browse the site, share links to its pages, and use the inquiry form to tell us about a genuine project. Please
          don’t:
        </p>
        <ul>
          <li>send spam, automated or bulk submissions, or anything unlawful, abusive or misleading through the form;</li>
          <li>try to get around the site’s security, rate limits or spam protection, or disrupt the site or its providers;</li>
          <li>copy the site in bulk with automated tools, or place it inside another website so that it looks like someone else’s;</li>
          <li>suggest that you are Signal 73, or that we endorse you, when we don’t.</li>
        </ul>
        <p>We may block access from anyone who misuses the site.</p>
      </>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    body: (
      <>
        <p>
          Unless stated otherwise, the content of this website belongs to Signal 73. That includes its text, design, code, graphics and
          illustrations, the Signal 73 name, the Morse “73” mark, and the concept brands and screenshots in our portfolio.{' '}
          <Confirm>that you own or have licensed all of this</Confirm>
        </p>
        <p>
          You may quote short excerpts with credit and a link back. Please don’t reuse our designs, content, brand or mark in your own or
          commercial work without our written permission.
        </p>
        <p>
          Some material belongs to others. The typefaces Schibsted Grotesk, Instrument Serif and IBM Plex Mono are used under the SIL Open
          Font License. Other names and trademarks belong to their owners, and mentioning them doesn’t imply any connection or endorsement.
        </p>
      </>
    ),
  },
  {
    id: 'portfolio',
    title: 'Our portfolio projects',
    body: (
      <>
        <p>
          The case studies in our <Link to="/work">work</Link> section ({projects.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}) are
          self-initiated concept projects:
        </p>
        <ul>
          <li>the businesses are fictional, and none of these projects was commissioned or paid for by a client;</li>
          <li>we claim no client results, metrics or testimonials for them;</li>
          <li>the screenshots are real captures of the sites we designed and built for these concepts;</li>
          <li>any similarity to a real business with a similar name is unintended.</li>
        </ul>
        <p>
          <Confirm>that you have checked the concept names against real businesses and trademarks</Confirm>
        </p>
      </>
    ),
  },
  {
    id: 'links',
    title: 'Other websites',
    body: (
      <p>
        This site may link to websites run by others, such as our service providers’ privacy policies. We don’t control those sites and
        aren’t responsible for their content, availability or privacy practices. A link doesn’t mean we endorse a site. Email links open
        your own email app.
      </p>
    ),
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    body: (
      <p>
        We take care with this website, but it is provided “as is” and “as available”. Its content is general information and not
        professional advice for your situation. We don’t promise that the site will always be available, free of errors or free of
        harmful components. Nothing in these terms limits any rights you have by law that cannot be limited.{' '}
        <Confirm>legal review of this wording for your jurisdiction</Confirm>
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        To the extent the law allows, Signal 73 is not liable for any indirect or consequential loss, or any loss of data, profit or
        business, arising from your use of this website or your reliance on its content. This doesn’t exclude or limit liability that
        cannot be excluded or limited by law.{' '}
        <Confirm>legal review of this clause, and whether you want a cap on liability</Confirm>
      </p>
    ),
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: (
      <p>
        How we handle information you send us is explained in our <Link to="/privacy">privacy policy</Link>.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these terms from time to time. The version on this page, with its date, is the one that applies.
        <br />
        Last updated: <Confirm>the date these terms are approved and published</Confirm>
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: (
      <p>
        <Confirm>the governing law and where disputes would be heard, or a decision to leave this section out</Confirm>
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        Questions about these terms: <ContactRoute />.
      </p>
    ),
  },
]

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      label="Terms"
      title={<>Website terms <span className="serif">of use.</span></>}
      lead={<p>The ground rules for using this website. Client projects are covered by a separate written agreement, not by these terms.</p>}
      questions={questions}
      sections={sections}
    />
  )
}
