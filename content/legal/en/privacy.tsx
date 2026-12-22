import Link from "next/link"
import type { LegalDocument } from "@/components/legal/legal-page"
import { site } from "@/content/site"
import { localizedPath } from "@/lib/i18n/routes"

const email = (
  <a href={`mailto:${site.email}`}>{site.email}</a>
)

/** `termsHref` cambia en el prototipo, que tiene sus propias páginas legales. */
export const privacyDoc = (termsHref: string = localizedPath("terms", "en")): LegalDocument => ({
  updated: "2026-12-22",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      content: (
        <>
          <p>
            Klyra Works is a software development studio based in {site.address.locality}, {site.address.region},{" "}
            {site.address.country}. We are responsible for the personal data you send us through this website and
            our contact channels.
          </p>
          <p>For anything related to your data, you can write to us at {email}.</p>
        </>
      ),
    },
    {
      id: "data-we-collect",
      title: "What data we collect",
      content: (
        <>
          <p>We only collect the data we need to help you:</p>
          <ul>
            <li>
              <strong>Contact form:</strong> your name, your business name, your email address, your phone number
              (if you choose to give it), the service you are interested in and the message you write to us.
            </li>
            <li>
              <strong>WhatsApp and email:</strong> the information you share with us when you write to us, such as
              your name, your number or email address and the content of the conversation.
            </li>
            <li>
              <strong>Website usage metrics:</strong> we use Vercel Web Analytics to see, in aggregate, which pages
              are visited, from which country and with what type of device or browser. This tool does not use
              cookies and does not allow us to identify you personally.
            </li>
          </ul>
          <p>
            This website does not use advertising or tracking cookies. The only thing we store in your browser is the
            language you choose (Spanish or English), so we can show you the site in that language next time.
          </p>
        </>
      ),
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      content: (
        <>
          <p>
            We use your data only to reply to your enquiry, understand what your business needs and, where
            appropriate, prepare a quote for you. The aggregate metrics help us improve the website.
          </p>
          <p>
            We do not sell or rent your data, and we do not use it to send you advertising or to build a profile of
            you.
          </p>
        </>
      ),
    },
    {
      id: "legal-basis",
      title: "Legal basis",
      content: (
        <p>
          We process your data on the basis of your consent, which you give us when you send the form or write to us
          on WhatsApp or by email, in accordance with Ecuador&apos;s Organic Law on Personal Data Protection (Ley
          Orgánica de Protección de Datos Personales, 2021). You can withdraw your consent at any time by writing to
          us at {email}.
        </p>
      ),
    },
    {
      id: "service-providers",
      title: "Who we share it with",
      content: (
        <>
          <p>
            We do not share your data with third parties for their own purposes. To run the website we rely on two
            providers that process data on our behalf:
          </p>
          <ul>
            <li>
              <strong>Resend:</strong> delivers the message you write in the contact form to our inbox.
            </li>
            <li>
              <strong>Vercel:</strong> hosts this website and provides the aggregate usage metrics.
            </li>
          </ul>
          <p>
            Both providers have servers in the United States, so your data may be transferred to that country. We only
            work with providers that apply appropriate security and confidentiality measures.
          </p>
          <p>
            The reviews we show are public on Google Maps; our server fetches them and we send Google no data about your visit. Google’s privacy policy applies if you open the links to Google.
            If you write to us on WhatsApp, that conversation is also governed by WhatsApp&apos;s own terms and
            privacy policy.
          </p>
        </>
      ),
    },
    {
      id: "retention",
      title: "How long we keep it",
      content: (
        <p>
          We keep your data for 12 months from our last contact with you. After that we delete it, unless we have
          started a business relationship: in that case we keep it for as long as the relationship lasts and for as
          long as the law requires.
        </p>
      ),
    },
    {
      id: "your-rights",
      title: "Your rights",
      content: (
        <>
          <p>You have the right to:</p>
          <ul>
            <li>
              <strong>Access:</strong> know what data we hold about you.
            </li>
            <li>
              <strong>Rectification:</strong> correct inaccurate or incomplete data.
            </li>
            <li>
              <strong>Erasure:</strong> ask us to delete your data.
            </li>
            <li>
              <strong>Objection:</strong> ask us to stop using your data.
            </li>
            <li>
              <strong>Portability:</strong> receive your data in a commonly used format.
            </li>
          </ul>
          <p>
            To exercise them, write to us at {email} explaining what you need. We will reply within a reasonable time
            and within the deadlines set by law. If you feel we have not handled your request properly, you can file a
            complaint with Ecuador&apos;s Superintendency of Personal Data Protection.
          </p>
        </>
      ),
    },
    {
      id: "security",
      title: "Security",
      content: (
        <p>
          We protect your data with reasonable technical and organisational measures: the website only works over an
          encrypted connection (HTTPS), access to messages is limited to our team, and we do not keep more
          information than we need. No system is infallible, but if an incident ever affected your data, we would
          let you know.
        </p>
      ),
    },
    {
      id: "children",
      title: "Children",
      content: (
        <p>
          This website is meant for businesses. We do not knowingly collect data from anyone under 18. If you believe a
          minor has sent us their data, write to us and we will delete it.
        </p>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      content: (
        <p>
          We may update this policy when our services or the law change. We will publish the new version here with its
          update date. For the use of the website in general, see also our{" "}
          <Link href={termsHref}>Terms of use</Link>.
        </p>
      ),
    },
  ],
})

const privacy = privacyDoc()

export default privacy

/*
 * Internal note (not shown on the page): this text is a working draft for the
 * website and should be reviewed by a lawyer in Ecuador before it is treated
 * as final (LOPDP, international transfers, retention periods).
 */
