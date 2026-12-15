import { Link } from 'react-router'
import { Confirm, ContactRoute, LegalPage, LEGAL_CONTACT, type LegalSection } from '../components/Legal'

/*
 * Sources for every factual statement:
 * - Fields and validation: src/pages/Contact.tsx, src/lib/fields.ts.
 * - Delivery: api/contact.ts and api/_lib/email.ts (origin, size, rate limit,
 *   honeypot and field checks; Resend; Reply-To; no payload logging; IPs held
 *   in memory only).
 * - Cookies, storage, third parties: none in src/; production checked on
 *   2026-12-15 by loading every public page in a browser: no cookies, empty
 *   localStorage and sessionStorage, no host contacted other than
 *   signal73.com, no Set-Cookie on pages, 404s, assets or /api/contact.
 * Owner decisions (2026-12-15): Jacob Wainwright, individual sole proprietor
 * operating as Signal 73, California; US clients; hello@signal73.com;
 * purpose-based retention with an annual review of older inquiries; 30-day
 * response aim; Vercel Analytics and Speed Insights disabled; firewall
 * denies (403) rather than challenging; no sale, no marketing lists;
 * forwarding and CRM undecided, so only the verified delivery path is
 * described; not directed to children under 13.
 * Anything still open is wrapped in <Confirm>.
 */

const CHECKED = '15 December 2026'

const questions = [
  <>Attorney: does anything require a postal address on these pages? None is published, and none should be invented.</>,
  <>Attorney: confirm which state privacy laws apply. California’s CCPA covers only businesses above certain size thresholds.</>,
  <>How long do Vercel’s request logs keep data on your plan, and what fields do they include? The policy names the kinds of data, not a period.</>,
  <>How long does Resend keep the emails it sends for you, including their content? The policy describes this without a period.</>,
  <>Check whether you need to file a fictitious business name statement for “Signal 73” in your county. The policy names you as the operator either way.</>,
  <>The effective date: the date you approve and publish this policy.</>,
]

const sections: LegalSection[] = [
  {
    id: 'summary',
    title: 'The short version',
    body: (
      <ul>
        <li>If you send a project inquiry, we use what you write only to reply to you and talk about your project.</li>
        <li>We don’t sell personal information, and we don’t add people who contact us to marketing lists.</li>
        <li>The website doesn’t use analytics, advertising trackers or embedded content from other companies.</li>
        <li>
          You can ask what we hold about you, or ask us to correct or delete it, at <ContactRoute />.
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
          Signal 73 is the name under which Jacob Wainwright, an individual sole proprietor in California, United States, offers web
          design and development services. Signal 73 is not a separate company. In this policy, “Signal 73”, “we”, “us” and “our” mean
          Jacob Wainwright, operating as Signal 73.
        </p>
        <p>
          This policy covers the signal73.com website and inquiries sent through it or to our email address. Our services are offered to
          businesses in the United States. Client work is covered by a separate written agreement.
        </p>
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
          The form also contains a hidden field that people don’t see. Automated spam tools tend to fill it in, so a submission with that
          field filled in is rejected.
        </p>
        <p>
          While you type, your answers stay on the page in your browser. The site doesn’t save drafts on your device or send anything
          until you press “Send inquiry”. If online sending is ever unavailable, the page offers to copy your message or open it in your
          own email app. Both happen on your device.
        </p>

        <h3>When you email us directly</h3>
        <p>We receive your email address, your message and anything you choose to include.</p>

        <h3>When you visit any page</h3>
        <p>
          Like any website, ours receives the technical information your browser sends with each request. That includes your IP address,
          the page requested, the date and time, and your browser and device type. Our hosting provider, Vercel, processes this to deliver
          the site and protect it from abuse, and keeps request logs as described under{' '}
          <a href="#retention">How long we keep it</a>.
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
          <li>to read your inquiry and reply to you;</li>
          <li>to talk through a possible project with you, if you want to;</li>
          <li>to protect the inquiry form from spam and abuse, and to keep the website secure and working.</li>
        </ul>
        <p>
          We don’t sell personal information, and we don’t add people who contact us to marketing lists. We may disclose information if
          the law requires it.
        </p>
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
            A small server function on Vercel checks the request first. It must come from our own website, stay under a size limit, and
            stay within a limit on how often one IP address can send. Required fields must be present and in the expected format, and
            the hidden spam field must be empty. Requests that fail a check are rejected and go no further.
          </li>
          <li>
            The function passes your details to Resend, our email delivery provider, which sends them as an email to{' '}
            <a href={`mailto:${LEGAL_CONTACT}`}>{LEGAL_CONTACT}</a>. Your address is set as the “reply-to”, so our reply goes straight to
            you. The email is never sent “from” your address.
          </li>
          <li>That inbox is hosted by Google Workspace, where we read and reply to inquiries.</li>
        </ol>
        <p>
          The function doesn’t write the contents of your inquiry to its logs, and the website doesn’t store inquiries in a database. To
          apply the sending limit, the function keeps senders’ IP addresses in the memory of the server handling the request while that
          server is running. They are not written to logs or storage. Vercel’s firewall also limits how often requests can be sent, and
          refuses requests over that limit without showing a challenge.
        </p>
        <p>
          The page only tells you an inquiry was sent once Resend confirms it accepted the email for delivery. If anything fails, the page
          says so, and your answers stay in the form.
        </p>
      </>
    ),
  },
  {
    id: 'providers',
    title: 'Who else handles your information',
    body: (
      <>
        <p>
          The website delivers each inquiry to our Google Workspace inbox through the services below. Each handles personal information
          under its own terms and privacy policy.
        </p>
        <table className="legal-table">
          <caption className="visually-hidden">Service providers and what they handle</caption>
          <thead>
            <tr>
              <th scope="col">Provider</th>
              <th scope="col">What it does for us</th>
              <th scope="col">What it handles</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <a href="https://vercel.com/legal/privacy-policy" rel="noopener">Vercel</a>
              </th>
              <td>Hosts the website, runs the inquiry function, and provides the firewall and rate limiting.</td>
              <td>Request data such as IP addresses, and your inquiry as it passes through.</td>
            </tr>
            <tr>
              <th scope="row">
                <a href="https://resend.com/legal/privacy-policy" rel="noopener">Resend</a>
              </th>
              <td>Sends the inquiry email to our inbox.</td>
              <td>Your inquiry, your email address and records of the email it sent.</td>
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
        <p>
          These providers are based in the United States and may process information in other countries. This list describes the
          services we use today. If that changes, we will update this page.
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
          The website doesn’t use analytics, advertising pixels, social media widgets or embedded content from other companies. Its fonts
          and images are served from our own domain. When we checked the live site on {CHECKED}, its pages set no cookies, stored nothing
          in the browser, and didn’t contact any server other than signal73.com.
        </p>
        <p>
          Our hosting provider’s security systems are separate from our code. If they ever need to check whether a visitor is a person,
          for example during an attack on the site, they could set a cookie for that purpose. We don’t use cookies for analytics or
          advertising.
        </p>
        <h3>Do Not Track and Global Privacy Control</h3>
        <p>
          We don’t track visitors across websites or over time, and we don’t let third parties do so through our website. Because there is
          no such tracking to turn off, the site works the same whether or not your browser sends a Do Not Track or Global Privacy Control
          signal.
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
          We keep an inquiry, and our correspondence about it, for as long as we need it for the reason you sent it: to reply to you and to
          discuss a possible project. Once a year we review older inquiries and delete those we no longer need. The review is a check,
          not a deletion date. An inquiry can be kept for more than a year while it is still needed, for example during an ongoing
          conversation, and it can be deleted sooner. If you ask us to delete it, we will, unless the law requires us to keep it.
        </p>
        <p>
          Vercel keeps request logs, and Resend keeps records of the emails it sends, for periods set by their services and our account
          plans, not by us. <Confirm>how long each provider keeps this data on your plans</Confirm>
        </p>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your requests',
    body: (
      <>
        <p>
          You can ask what personal information we hold about you, ask us to correct it, or ask us to delete your inquiry and our
          correspondence. Email <ContactRoute />. We may need to confirm the request comes from you before acting on it. We aim to respond
          within 30 calendar days, subject to applicable law.
        </p>
        <p>
          Depending on where you live, you may have other rights under the law. We will handle any request as that law requires.{' '}
          <Confirm>attorney review of which state privacy laws apply</Confirm>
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
          browser. Inquiries are checked and rate-limited before they are passed on, and the website doesn’t store them in a database.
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
        This website is for businesses and is not directed to children under 13. We don’t knowingly collect personal information from
        children under 13. If you believe a child has sent us information, contact us so we can delete it.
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
        Jacob Wainwright, operating as Signal 73, California, United States. Email <ContactRoute />.{' '}
        <Confirm>attorney review of whether a postal address must be published</Confirm>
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
