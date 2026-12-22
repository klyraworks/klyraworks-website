import Link from "next/link"
import type { LegalDocument } from "@/components/legal/legal-page"
import { site } from "@/content/site"
import { localizedPath } from "@/lib/i18n/routes"

/** `privacyHref` cambia en el prototipo, que tiene sus propias páginas legales. */
export const termsDoc = (privacyHref: string = localizedPath("privacy", "en")): LegalDocument => ({
  updated: "2026-12-22",
  sections: [
    {
      id: "about-this-site",
      title: "About this website",
      content: (
        <>
          <p>
            klyraworks.com is the website of Klyra Works, a software development studio based in{" "}
            {site.address.locality}, {site.address.region}, {site.address.country}. Here we present our services and
            projects and offer you ways to get in touch.
          </p>
          <p>
            By using the website you accept these terms. We may update them when needed; the version in force is always
            the one published on this page, with its update date.
          </p>
        </>
      ),
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      content: (
        <>
          <p>You are free to use the website to get to know us and contact us. We ask that you do not:</p>
          <ul>
            <li>send false information, or other people&apos;s data without their permission;</li>
            <li>use the contact form to send advertising, spam or offensive content;</li>
            <li>try to access the website without authorisation, alter it or disrupt how it works;</li>
            <li>copy its content in an automated or large-scale way.</li>
          </ul>
        </>
      ),
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      content: (
        <>
          <p>
            The text, design, logo and other content on this website belong to Klyra Works or are used with
            permission. You may not reproduce them or use them for commercial purposes without our written
            permission.
          </p>
          <p>
            Third-party brands and names that appear on the website belong to their respective owners. Ownership of
            the software we build for each client is set out in the contract for that project.
          </p>
        </>
      ),
    },
    {
      id: "information-and-quotes",
      title: "Information and quotes",
      content: (
        <>
          <p>
            The information on the website is for guidance and describes in general terms how we work. It is not a
            binding offer.
          </p>
          <p>
            The quotes and proposals we send you are not binding on their own either: each project is formalised in a
            separate contract, which sets the scope, timelines, price and delivery terms.
          </p>
        </>
      ),
    },
    {
      id: "external-links",
      title: "External links",
      content: (
        <p>
          Project descriptions reflect the time of delivery or use. Animations are illustrative recreations. Features and availability may change.
          The website includes links to third-party services such as WhatsApp, Instagram, Google Maps and our clients’ websites. When you use them you
          leave our website, and the terms and privacy policies of each service apply. We have no control over them.
        </p>
      ),
    },
    {
      id: "liability",
      title: "Limitation of liability",
      content: (
        <p>
          We take care to keep the website working well and its information accurate, but we cannot guarantee that it
          will always be available or error-free. To the extent permitted by law, Klyra Works is not liable for any
          damage arising from the use of, or inability to use, the website, or for the content of third-party sites we
          link to.
        </p>
      ),
    },
    {
      id: "governing-law",
      title: "Governing law",
      content: (
        <p>
          These terms are governed by the laws of the Republic of Ecuador. If a disagreement arises, we will first try
          to resolve it directly and amicably; if that is not possible, it will be submitted to the competent courts of
          Ecuador.
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      content: (
        <p>
          If you have any questions about these terms, write to us at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. To learn how we handle your data, see our{" "}
          <Link href={privacyHref}>Privacy policy</Link>.
        </p>
      ),
    },
  ],
})

const terms = termsDoc()

export default terms

/*
 * Internal note (not shown on the page): this text is a working draft for the
 * website and should be reviewed by a lawyer in Ecuador before it is treated
 * as final (limitation of liability, jurisdiction).
 */
