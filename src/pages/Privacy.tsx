import { Link } from 'react-router'
import { Confirm, ContactRoute, LegalPage, LEGAL_CONTACT, type LegalSection } from '../components/Legal'

/*
 * Every statement here is drawn from the code and deployment as built:
 * src/pages/Contact.tsx and src/lib/fields.ts (fields), api/contact.ts and
 * api/_lib/email.ts (validation, rate limit, Resend delivery, Reply-To), the
 * absence of cookies, storage, analytics and third-party requests in src/,
 * and self-hosted fonts. Owner decisions confirmed on 2026-12-15: sole
 * proprietorship in California; contact hello@signal73.com; purpose-based
 * retention with an annual review; 30-day response target; Vercel Analytics
 * and Speed Insights disabled; firewall denies (403) rather than challenging.
 * Anything still open is wrapped in <Confirm>.
 */

const questions = [
  <>Should the policy name you, the individual owner? Signal 73 is a sole proprietorship, so legally the operator is you. Also check whether you need to file a fictitious business name statement with your county for “Signal 73”; California generally requires one when a sole proprietor trades under a name that doesn’t include their surname.</>,
  <>Do you look at Vercel’s request logs, and how long does your Vercel plan keep them?</>,
  <>How long does your Resend account keep sent emails and delivery records?</>,
  <>Do you serve or market to people outside the United States, for example in the EU or UK? If so, a lawyer should add the legal bases and rights those laws require. California’s CCPA applies only to businesses above certain size thresholds, which a lawyer can confirm you are below.</>,
  <>Which minimum age should the policy state? The site is not aimed at children.</>,
  <>Do you forward inquiry emails to anyone else, or copy them into other tools such as a CRM or project manager?</>,
  <>The effective date: the date you approve and publish this policy.</>,
]

const sections: LegalSection[] = [
  {
    id: 'summary',
    title: 'The short version',
    body: (
      <ul>
        <li>This website sets no cookies and uses no analytics, advertising trackers, social widgets or embedded third-party content.</li>
        <li>If you send a project inquiry, we receive what you type in the form and use it only to reply to you about your project.</li>
        <li>We never sell your details or add you to a mailing list.</li>
        <li>
          You can ask what we hold about you, or ask us to delete it, at <ContactRoute />.
        </li>
      </ul>
    ),
  },
  {
    id: 'who',
    title: 'Who we are',
    body: (
      <>
        <p>
          Signal 73 is an independent web design and development studio, run as a sole proprietorship in California, United States. This
          policy explains what happens to personal information when you visit signal73.com or contact us through it. In this policy,
          “Signal 73”, “we” and “us” mean Signal 73 and its owner.{' '}
          <Confirm>whether to name the owner here</Confirm>
        </p>
        <p>This policy covers this website only. Work for clients is covered by a separate written agreement.</p>
      </>
    ),
  },
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <h3>When you send a project inquiry</h3>
        <p>The form on our <Link to="/contact">contact page</Link> asks for:</p>
        <ul>
          <li>your name and email address (required);</li>
          <li>your business or organization (optional);</li>
          <li>what you need and your timeline, chosen from fixed options (required);</li>
          <li>a description of your project, up to 4,000 characters (required).</li>
        </ul>
        <p>
          The form also contains a hidden field that people never see. Automated spam tools tend to fill it in, so a submission with that
          field filled in is rejected.
        </p>
        <p>
          While you type, your answers stay on the page in your browser. The site does not save drafts on your device or send anything
          until you press “Send inquiry”. If online sending is ever unavailable, the page offers to copy your message or open it in your
          own email app. Both happen on your device.
        </p>

        <h3>When you email us directly</h3>
        <p>We receive your email address, your message and anything you choose to include.</p>

        <h3>When you visit any page</h3>
        <p>
          Like every website, the servers that deliver ours receive the technical information your browser sends with each request:
          your IP address, the page requested, the date and time, your browser and device type, and the referring page. Our hosting
          provider, Vercel, processes this to deliver the site and protect it from abuse.{' '}
          <Confirm>whether you look at these request logs, and how long Vercel keeps them on your plan</Confirm>
        </p>

        <h3>What we don’t collect</h3>
        <p>There are no accounts, payments or file uploads on this website.</p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <>
        <ul>
          <li>to read your inquiry and reply to you about your project;</li>
          <li>to talk through a possible project with you, if you want to;</li>
          <li>to protect the inquiry form from spam and abuse, and to keep the website secure and working.</li>
        </ul>
        <p>We use your details only for these purposes. We never sell them or add you to a mailing list.</p>
      </>
    ),
  },
  {
    id: 'journey',
    title: 'How an inquiry reaches us',
    body: (
      <>
        <ol>
          <li>Your browser sends the form to our website over an encrypted HTTPS connection.</li>
          <li>
            A small server function on Vercel checks the request before anything else happens. It must come from our own website,
            stay under a size limit, and arrive within a limit on how often one IP address can send. Every required field must be
            present and in the expected format, and the hidden spam field must be empty. Requests that fail any check are rejected
            and go no further.
          </li>
          <li>
            The function passes your details to Resend, our email delivery provider, which sends them as an email to{' '}
            <a href={`mailto:${LEGAL_CONTACT}`}>{LEGAL_CONTACT}</a>. Your email address is set as the “reply-to”, so our reply goes
            straight to you. The email is never sent “from” your address.
          </li>
          <li>Our inbox is hosted by Google Workspace. We read your inquiry and reply from there.</li>
        </ol>
        <p>
          The function doesn’t write the contents of your inquiry to its logs, and we don’t store inquiries in a database. For the
          frequency limit, the function keeps senders’ IP addresses only in the memory of the server handling the request, for as long as
          that server is running. They are never written to logs or storage. Vercel’s firewall also limits how often requests can be sent
          and blocks requests over that limit. It doesn’t show challenges or puzzles.
        </p>
        <p>
          We only report an inquiry as sent once Resend confirms it has accepted it for delivery. If anything fails, the page tells you,
          and your answers stay in the form.
        </p>
      </>
    ),
  },
  {
    id: 'providers',
    title: 'Service providers',
    body: (
      <>
        <p>We use these companies to run the website and handle inquiries. Each processes personal information under its own privacy terms.</p>
        <table className="legal-table">
          <caption className="visually-hidden">Service providers and what they process</caption>
          <thead>
            <tr>
              <th scope="col">Provider</th>
              <th scope="col">What it does for us</th>
              <th scope="col">What it processes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <a href="https://vercel.com/legal/privacy-policy" rel="noopener">Vercel</a>
              </th>
              <td>Hosts the website, runs the inquiry function and provides the firewall and rate limiting.</td>
              <td>Request data such as IP addresses, and your inquiry as it passes through.</td>
            </tr>
            <tr>
              <th scope="row">
                <a href="https://resend.com/legal/privacy-policy" rel="noopener">Resend</a>
              </th>
              <td>Delivers the inquiry email to our inbox.</td>
              <td>Your inquiry, your email address and delivery records.</td>
            </tr>
            <tr>
              <th scope="row">
                <a href="https://cloud.google.com/terms/cloud-privacy-notice" rel="noopener">Google Workspace</a>
              </th>
              <td>Hosts our email.</td>
              <td>Your inquiry email and any correspondence that follows.</td>
            </tr>
          </tbody>
        </table>
        <p>We are based in the United States. Our providers may process information in the United States and other countries.</p>
        <p>
          We don’t share your information with anyone else, except where the law requires it.{' '}
          <Confirm>that inquiries are not forwarded to anyone else or copied into other tools</Confirm>
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and tracking',
    body: (
      <>
        <p>
          This website sets no cookies and doesn’t use your browser’s storage. It has no analytics, advertising pixels, social media
          widgets or embedded content from other companies. Fonts and images are served from our own domain, so loading a page doesn’t
          contact any third party.
        </p>
        <h3>Do Not Track and Global Privacy Control</h3>
        <p>
          We don’t track visitors across websites or over time, and we don’t allow third parties to do so through our website. Because
          there is no tracking to switch off, the site works the same whether or not your browser sends a Do Not Track or Global Privacy
          Control signal.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <>
        <p>
          We keep an inquiry, and our correspondence about it, only for as long as we need it for the reason you sent it: to reply to you
          and to discuss a possible project. We review the inquiries we hold once a year and delete those we no longer need.
        </p>
        <p>
          Resend keeps delivery records, and Vercel keeps request logs, for the periods set by their own policies and our account
          settings. <Confirm>those periods for your Resend and Vercel plans</Confirm>
        </p>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your choices and requests',
    body: (
      <>
        <p>
          You can ask us what personal information we hold about you, ask us to correct it, or ask us to delete your inquiry and our
          correspondence. Contact us at <ContactRoute />. We may need to check that the request comes from you before acting on it. We aim
          to respond within 30 calendar days, subject to applicable law.
        </p>
        <p>
          Depending on where you live, you may have further rights under local law.{' '}
          <Confirm>whether you serve people outside the United States, and the rights their laws give (to be reviewed by a lawyer)</Confirm>
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <>
        <p>
          The whole site is served over HTTPS. The key that lets the website send email stays on the server and is never sent to your
          browser. Inquiries are checked and rate-limited before they are sent on, and they are not stored in a database.
        </p>
        <p>
          No system is perfectly secure, and email is not end-to-end encrypted. Please don’t send passwords, payment details or other
          sensitive information through the form.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        This website is for businesses and is not aimed at children. We don’t knowingly collect information from anyone under{' '}
        <Confirm>the minimum age</Confirm>.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        If how we handle personal information changes, we will update this page and the date below.
        <br />
        Last updated: <Confirm>the date this policy is approved and published</Confirm>
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        Questions about this policy or your information: <ContactRoute />. Signal 73 is based in California, United States.
      </p>
    ),
  },
]

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy"
      label="Privacy"
      title={<>Privacy <span className="serif">policy.</span></>}
      lead={<p>What we collect when you use this website or send us an inquiry, why, who helps us handle it, and how to ask about it.</p>}
      questions={questions}
      sections={sections}
    />
  )
}
