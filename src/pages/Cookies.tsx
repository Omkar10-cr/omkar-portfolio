import { Link } from "react-router";
import LegalLayout, { LegalSection } from "@/components/legal/LegalLayout";
import { PROCESSORS, SITE } from "@/data/site";

export default function Cookies() {
  return (
    <LegalLayout
      title="Cookie Policy"
      intro="This policy explains whether this website uses cookies, what runs in your browser when you visit, and how you can control it."
    >
      <LegalSection heading="1. The short answer">
        <p>
          This website does not set advertising, marketing, profiling or
          analytics cookies, and it does not embed third-party tracking scripts.
          Because no non-essential cookies are used, you are not shown a cookie
          consent banner: there is nothing to consent to.
        </p>
        <p>
          If analytics or advertising are ever added to this site, this policy
          will be updated first and a consent mechanism will be introduced before
          anything non-essential is loaded.
        </p>
      </LegalSection>

      <LegalSection heading="2. What cookies are">
        <p>
          Cookies are small text files that a website asks your browser to store.
          They are commonly used to keep you signed in, remember preferences, or
          track visitors across sites. Similar technologies include local
          storage, which stores data in your browser without sending it back with
          every request.
        </p>
      </LegalSection>

      <LegalSection heading="3. What this site stores in your browser">
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong className="font-semibold text-ink">Anonymous visitors.</strong>{" "}
            Nothing is stored for tracking purposes when you simply read the
            pages. Browsing this site does not create an advertising or analytics
            identifier.
          </li>
          <li>
            <strong className="font-semibold text-ink">Signing in.</strong> The
            private &quot;command center&quot; area is protected by an
            authentication provider. If you deliberately sign in, an
            authentication token is stored in your browser&apos;s local storage so
            you stay signed in. Signing out and clearing site data removes it.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="4. Requests that leave your browser">
        <p>
          Some parts of this page are loaded from other services. As with any
          request to any server, those services can see your IP address and
          browser user agent:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          {PROCESSORS.map((p) => (
            <li key={p.name}>
              <strong className="font-semibold text-ink">{p.name}:</strong> {p.role}
            </li>
          ))}
        </ul>
        <p>
          None of these requests is used by this site to build a profile of you.
        </p>
      </LegalSection>

      <LegalSection heading="5. Do I need cookie consent?">
        <p>
          Indian law does not currently require a cookie banner on every website.
          The Digital Personal Data Protection Act, 2023 is concerned with
          personal data, so where a cookie or similar technology processes
          personal data, there must be a lawful basis for it. This site avoids the
          question entirely by not running non-essential cookies.
        </p>
        <p>
          Visitors in the European Union or the United Kingdom are covered by the
          ePrivacy rules, which require prior consent before storing or reading
          information on a device, except where it is strictly necessary. If this
          site is ever changed to include analytics or advertising, prior consent
          will be required for those visitors, and a consent mechanism will be
          added at the same time.
        </p>
      </LegalSection>

      <LegalSection heading="6. How to control cookies yourself">
        <p>
          All major browsers let you view, block and delete cookies and site
          data, usually under a privacy or site-data section of their settings.
          Blocking site data does not stop you reading this website; it only
          affects features that rely on storing something in your browser, such
          as staying signed in.
        </p>
      </LegalSection>

      <LegalSection heading="7. More information">
        <p>
          How personal data is handled is described in the{" "}
          <Link
            to="/privacy"
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            Privacy Policy
          </Link>
          . Questions can be sent to{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
