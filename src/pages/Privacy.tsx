import { Link } from 'react-router'
import { ContactRoute, LegalPage, LEGAL_CONTACT, type LegalSection } from '../components/Legal'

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
 * - Cal.com booking embed (src/components/BookingSection.tsx,
 *   src/lib/calEmbed.ts): checked on 2026-12-15 against the production build
 *   in Chromium. Nothing outside the site is contacted until the booking
 *   section nears the viewport. Then the browser contacts app.cal.com and
 *   lh3.googleusercontent.com (the host's profile photo); app.cal.com sets one
 *   cookie, __cf_bm on .cal.com (Cloudflare bot management, ~30-minute
 *   expiry); localStorage and sessionStorage stay empty on the page and in the
 *   Cal.com frame. Booking form: name and email (required), additional notes
 *   and guests (optional). Cal.com's own notice in the form: "Cal.com
 *   processes your details on their behalf." The event location is Google Meet.
 *   Owner confirmed 2026-12-15: Cal.com is connected to the owner's Google
 *   Calendar; confirmation and reminder emails are on; bookings follow the
 *   inquiry retention rule.
 * Owner decisions (2026-12-15): Jacob Wainwright, individual sole proprietor
 * operating as Signal 73, California; US clients; hello@signal73.com;
 * purpose-based retention with an annual review of older inquiries; 30-day
 * response aim; Vercel Analytics and Speed Insights disabled; firewall
 * denies (403) rather than challenging; no sale, no marketing lists;
 * no forwarding or CRM (confirmed 2026-12-15); not directed to children
 * under 13.
 * Published by the owner's decision on 2026-12-15 without attorney review;
 * the page makes no claim of legal review or of compliance with any law.
 */

const CHECKED = '15 December 2026'

const sections: LegalSection[] = [
  {
    id: 'summary',
    title: 'The short version',
    body: (
      <ul>
        <li>If you send a project inquiry, we use what you write only to reply to you and talk about your project.</li>
        <li>We don’t sell personal information, and we don’t add people who contact us to marketing lists.</li>
        <li>
          If you book a consultation, the booking is handled by Cal.com, a scheduling service, and we use your details only to hold the
          call.
        </li>
        <li>
          The website doesn’t use analytics or advertising trackers. The only content from another company is the Cal.com booking
          calendar on our contact page.
        </li>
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

        <h3>When you book a consultation</h3>
        <p>
          The booking calendar on our <Link to="/contact">contact page</Link> is provided by Cal.com. When you book a call through it,
          Cal.com collects:
        </p>
        <ul>
          <li>your name and email address (required);</li>
          <li>any notes you add about what you’d like to discuss, and the email addresses of any guests you invite (optional);</li>
          <li>the date, time and time zone you choose.</li>
        </ul>
        <p>
          Cal.com processes these details for us to schedule the call, and shares them with us so we can hold it. The call takes place on
          Google Meet. You can also book on Cal.com’s own site using the “Open booking calendar” link.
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
        <p>There are no accounts, payments or file uploads on this website, and booking a consultation is free.</p>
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
          <li>to schedule, hold and, if needed, reschedule a consultation you book;</li>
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
          The website delivers each inquiry to our Google Workspace inbox, and consultations are booked through Cal.com, using the
          services below. Each handles personal information under its own terms and privacy policy.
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
              <td>
                Your inquiry email and any correspondence that follows. For a booked consultation, the event Cal.com adds to our
                Google Calendar and the Google Meet call.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <a href="https://cal.com/privacy" rel="noopener">Cal.com</a>
              </th>
              <td>Shows the booking calendar on our contact page and schedules consultations.</td>
              <td>
                Your booking details, and request data such as your IP address when the calendar loads. Cal.com emails you a
                booking confirmation and reminders.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          We don’t forward inquiries or bookings to anyone else or copy them into other tools, such as a customer relationship manager. These
          providers are based in the United States and may process information in other countries. This list describes the services we
          use today. If that changes, we will update this page.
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
          The website doesn’t use analytics, advertising pixels or social media widgets. Its fonts and images are served from our own
          domain. When we checked the live site on {CHECKED}, its pages set no cookies, stored nothing in the browser, and didn’t contact
          any server other than signal73.com.
        </p>
        <h3>The booking calendar</h3>
        <p>
          Our <Link to="/contact">contact page</Link> includes a booking calendar from Cal.com. It only loads when you scroll down to it.
          Your browser then connects to Cal.com’s servers (app.cal.com) and loads our profile photo from Google’s servers
          (lh3.googleusercontent.com), so both receive your IP address and browser details. When we checked on {CHECKED}, Cal.com set one
          cookie, named <code>__cf_bm</code>. It is a security cookie from Cloudflare, Cal.com’s network provider, used to tell people
          from automated traffic, and it expires after about 30 minutes. The calendar stored nothing else in the browser. Cal.com’s
          services may change, and what happens inside the calendar is covered by{' '}
          <a href="https://cal.com/privacy" rel="noopener">Cal.com’s privacy policy</a>. If you’d rather not load the calendar, don’t
          scroll to it: you can email us at <ContactRoute /> to arrange a call instead.
        </p>
        <p>
          Our hosting provider’s security systems are separate from our code. If they ever need to check whether a visitor is a person,
          for example during an attack on the site, they could set a cookie for that purpose. We don’t use cookies for analytics or
          advertising.
        </p>
        <h3>Do Not Track and Global Privacy Control</h3>
        <p>
          We don’t track visitors across websites or over time, and we don’t let third parties do so through our website. The Cal.com
          calendar’s cookie is for security, not tracking. Because there is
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
          A booked consultation is kept on the same basis as an inquiry: for as long as we need it to hold the call and discuss a
          possible project, and it is included in the same annual review.
        </p>
        <p>
          Vercel keeps request logs, Resend keeps records of the emails it sends, and Cal.com keeps booking records, for periods set by
          their services and our account plans, not by us.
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
          correspondence, or to cancel and delete a booking. Email <ContactRoute />. We may need to confirm the request comes from you before acting on it. We aim to respond
          within 30 calendar days, subject to applicable law.
        </p>
        <p>
          Depending on where you live, you may have additional rights under the law.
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
        If how we handle personal information changes, we will update this page and its “last updated” date.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        Jacob Wainwright, operating as Signal 73, California, United States. Email <ContactRoute />.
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
      sections={sections}
    />
  )
}
