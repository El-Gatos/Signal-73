import { Link } from 'react-router'
import { Confirm, ContactRoute, LegalPage, type LegalSection } from '../components/Legal'
import { site } from '../content/site'

/*
 * Every statement here is drawn from the code and deployment as built:
 * src/pages/Contact.tsx and src/lib/fields.ts (fields), api/contact.ts and
 * api/_lib/email.ts (validation, rate limit, Resend delivery, Reply-To), the
 * absence of cookies, storage, analytics and third-party requests in src/,
 * and self-hosted fonts. Anything that depends on the owner's own practices
 * or provider settings is wrapped in <Confirm>.
 */

const inbox = site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : 'the studio inbox'

const questions = [
  <>Who is the legal operator of the website: your own name as a sole proprietor, or a registered business? Is a postal address required where you operate?</>,
  <>How long do you keep inquiry emails in Google Workspace, both from people who become clients and from those who don’t?</>,
  <>Which privacy laws apply to you and the people you serve (for example GDPR or UK GDPR for European visitors, or US state laws)? This decides which rights and legal bases the policy must list. A lawyer should review this.</>,
  <>How quickly will you respond to data requests?</>,
  <>Are Vercel Web Analytics or Speed Insights switched off in the Vercel dashboard? The code includes neither, but both can be turned on there.</>,
  <>Do the production firewall rules only rate-limit and block, or can they also show a browser challenge? A challenge can set a security cookie.</>,
  <>Do you review or keep Vercel request logs, and on which Vercel plan? Log retention depends on the plan.</>,
  <>Which minimum age should the policy state? The site is not aimed at children.</>,
  <>Do you forward inquiry emails to anyone else, or copy them into other tools such as a CRM or project manager?</>,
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
          Signal 73 is an independent web design and development studio. This policy explains what happens to personal information
          when you visit signal73.com or contact us through it. In this policy “Signal 73”, “we” and “us” mean{' '}
          <Confirm>the legal name of the person or business that operates Signal 73</Confirm>.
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
          <Confirm>whether you access or keep these request logs, and for how long Vercel keeps them on your plan</Confirm>.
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
        <p>
          <Confirm>the legal bases for this processing, if laws such as the GDPR apply to you</Confirm>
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
            A small server function on Vercel checks the request before anything else happens. It must come from our own website,
            stay under a size limit, and arrive within a limit on how often one IP address can send. Every required field must be
            present and in the expected format, and the hidden spam field must be empty. Requests that fail any check are rejected
            and go no further.
          </li>
          <li>
            The function passes your details to Resend, our email delivery provider, which sends them as an email to {inbox}. Your
            email address is set as the “reply-to”, so our reply goes straight to you. The email is never sent “from” your address.
          </li>
          <li>Our inbox is hosted by Google Workspace. We read your inquiry and reply from there.</li>
        </ol>
        <p>
          The function doesn’t write the contents of your inquiry to its logs, and we don’t store inquiries in a database. For the
          frequency limit, the function keeps senders’ IP addresses only in the memory of the server handling the request, for as long as
          that server is running. They are never written to logs or storage. Vercel’s firewall applies its own rate limit as well.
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
        <p>
          These providers may process information in the United States and other countries.{' '}
          <Confirm>
            the countries involved, and any transfer safeguards you rely on, if transfer rules such as the GDPR’s apply
          </Confirm>
        </p>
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
        <p>
          <Confirm>
            that Vercel Web Analytics and Speed Insights are switched off, and that no firewall rule shows a browser challenge (which can
            set a security cookie)
          </Confirm>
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
          We keep inquiry emails in our inbox for <Confirm>your retention period, for example for inquiries that do and don’t lead to a project</Confirm>.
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
          correspondence. Contact us at <ContactRoute />. We may need to check that the request comes from you before acting on it, and
          we will reply within <Confirm>your response time</Confirm>.
        </p>
        <p>
          Depending on where you live, you may have further rights under local law.{' '}
          <Confirm>which privacy laws apply, and the rights they give (to be reviewed by a lawyer)</Confirm>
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
        Questions about this policy or your information: <ContactRoute />.{' '}
        <Confirm>a postal address, if your jurisdiction requires one</Confirm>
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
