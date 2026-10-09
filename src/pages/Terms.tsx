import { Link } from "react-router";
import LegalLayout, { LegalSection } from "@/components/legal/LegalLayout";
import { SITE } from "@/data/site";

export default function Terms() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      intro="These terms govern your use of this website. By browsing the site, submitting the contact form or leaving a comment, you agree to them."
    >
      <LegalSection heading="1. Who these terms are with">
        <p>
          This website is operated by {SITE.operator}, an{" "}
          {SITE.role.toLowerCase()} based in {SITE.location}. In these terms,
          &quot;we&quot; and &quot;us&quot; mean that operator, and &quot;you&quot;
          means the person using the site.
        </p>
      </LegalSection>

      <LegalSection heading="2. What this site is">
        <p>
          This site is an informational portfolio. It showcases software
          projects, skills and experience, and provides a way to get in touch. It
          is not an online shop: nothing is sold, ordered or paid for through
          this website, and no checkout or payment flow exists here.
        </p>
      </LegalSection>

      <LegalSection heading="3. Acceptable use">
        <p>You agree not to:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            submit content that is unlawful, defamatory, hateful, obscene,
            misleading or that infringes someone else&apos;s rights;
          </li>
          <li>
            use the contact form or comments to send spam, advertising,
            malware or bulk automated submissions;
          </li>
          <li>
            attempt to gain unauthorised access to any part of the site, its
            backend or its data;
          </li>
          <li>
            scrape, copy or republish substantial parts of the site in a way that
            interferes with its normal operation or misrepresents authorship.
          </li>
        </ul>
        <p>
          Access may be restricted or blocked if these rules are broken.
        </p>
      </LegalSection>

      <LegalSection heading="4. Intellectual property">
        <p>
          The code, design, text and graphics of this website are owned by the
          operator unless stated otherwise, and are protected by copyright.
        </p>
        <p>
          Names and marks belonging to third parties, including the certification
          bodies and technology vendors mentioned on this site, are the property
          of their respective owners. They are used descriptively to identify
          programmes completed or tools used. Their use does not imply any
          sponsorship, endorsement or affiliation.
        </p>
      </LegalSection>

      <LegalSection heading="5. Content you submit">
        <p>
          You keep ownership of anything you write in the contact form or in a
          comment. By posting a comment, you give the operator a non-exclusive,
          worldwide, royalty-free licence to store, display and distribute that
          comment as part of this website.
        </p>
        <p>
          Comments are public. Do not include personal, confidential or sensitive
          information in them. The operator may edit, hide or delete any comment
          at any time, including comments that breach these terms or that are
          reported as unlawful. To report a comment, email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="6. Accuracy of information">
        <p>
          Project descriptions, timelines and technical details on this site are
          self-reported by the operator and are provided in good faith. They are
          a summary of work rather than an audited record, and they may be
          simplified.
        </p>
        <p>
          Nothing on this site is professional advice of any kind. Do not rely on
          it as a substitute for advice suited to your own circumstances.
        </p>
      </LegalSection>

      <LegalSection heading="7. Availability and changes">
        <p>
          The site is provided on an &quot;as available&quot; basis. It may be
          changed, interrupted, or taken offline at any time, including features
          such as the interactive demos. No uptime or availability guarantee is
          given.
        </p>
      </LegalSection>

      <LegalSection heading="8. Links to other sites">
        <p>
          This site links to external destinations such as GitHub and LinkedIn.
          Those sites are governed by their own terms and privacy policies, and
          the operator is not responsible for their content or practices.
        </p>
      </LegalSection>

      <LegalSection heading="9. Disclaimers and liability">
        <p>
          The site is provided without warranties of any kind, whether express or
          implied, including as to accuracy or fitness for a particular purpose,
          to the fullest extent permitted by law.
        </p>
        <p>
          To the extent permitted by law, the operator is not liable for any
          indirect or consequential loss, or for loss of data, profit or business
          opportunity, arising from use of this website or reliance on its
          content.
        </p>
        <p>
          Nothing in these terms excludes or limits liability that cannot be
          excluded or limited under applicable law, and nothing affects your
          statutory rights as a consumer.
        </p>
      </LegalSection>

      <LegalSection heading="10. Privacy">
        <p>
          Personal data submitted through this site is handled as described in
          the{" "}
          <Link
            to="/privacy"
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            Privacy Policy
          </Link>{" "}
          and the{" "}
          <Link
            to="/cookies"
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="11. Governing law">
        <p>
          These terms are governed by the laws of India. Disputes arising from
          use of this website are subject to the exclusive jurisdiction of the
          courts at {SITE.jurisdiction}.
        </p>
      </LegalSection>

      <LegalSection heading="12. Changes to these terms">
        <p>
          These terms may be updated from time to time. The revision date at the
          top of this page shows the current version, and continued use of the
          site after an update means you accept it.
        </p>
      </LegalSection>

      <LegalSection heading="13. Contact">
        <p>
          Questions about these terms go to{" "}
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
