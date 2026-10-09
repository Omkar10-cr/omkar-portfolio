import { Link } from "react-router";
import LegalLayout, { LegalSection } from "@/components/legal/LegalLayout";
import { PROCESSORS, SITE } from "@/data/site";

export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro={`This policy explains what personal data this website collects, why it is collected, who can see it, how long it is kept, and how you can exercise your rights. It is written for visitors in India and follows the standards of the Digital Personal Data Protection Act, 2023.`}
    >
      <LegalSection heading="1. Who operates this website">
        <p>
          This website is operated by {SITE.operator}, an {SITE.role.toLowerCase()}{" "}
          based in {SITE.location}. This person is the data fiduciary for the
          purposes of the Digital Personal Data Protection Act, 2023, which means
          this person decides why and how personal data is processed.
        </p>
        <p>
          Privacy questions, requests and complaints go to{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            {SITE.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="2. What is collected, and why">
        <p>
          The website collects the minimum needed to answer you and to keep the
          site running:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong className="font-semibold text-ink">Contact form.</strong> Your
            first name, email address and message. A last name is optional. This
            data is used only to read and reply to your enquiry.
          </li>
          <li>
            <strong className="font-semibold text-ink">Project comments.</strong>{" "}
            If you leave a comment on a project page, the name and message you
            enter are stored and displayed publicly on that page.
          </li>
          <li>
            <strong className="font-semibold text-ink">Technical request data.</strong>{" "}
            The servers that host this site process standard request information
            such as your IP address and browser user agent in order to deliver
            the page and protect the service from abuse.
          </li>
          <li>
            <strong className="font-semibold text-ink">Runtime error reports.</strong>{" "}
            If the site hits an unexpected JavaScript error, the page URL and the
            error message are sent to the hosting provider so the fault can be
            fixed. This is an operational diagnostic, not behavioural tracking.
          </li>
        </ul>
        <p>
          No advertising identifiers, marketing pixels or behavioural analytics
          profiles are collected. See the{" "}
          <Link
            to="/cookies"
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            Cookie Policy
          </Link>{" "}
          for the full picture.
        </p>
      </LegalSection>

      <LegalSection heading="3. Basis for processing">
        <p>
          Where you submit a form or a comment, you provide the data voluntarily
          and it is processed for the specific purpose of responding to you or
          publishing the comment you chose to write. Where consent is the basis,
          it is taken through a clear affirmative action on the form, it is
          limited to the stated purpose, and it can be withdrawn at any time.
        </p>
        <p>
          Technical request data is processed because it is necessary to serve
          the website and to keep it secure.
        </p>
      </LegalSection>

      <LegalSection heading="4. Who else receives data">
        <p>
          Data is not sold, and it is not shared for advertising. It is handled
          by the service providers that make the site work:
        </p>
        <dl className="space-y-4">
          {PROCESSORS.map((p) => (
            <div key={p.name}>
              <dt className="font-semibold text-ink">{p.name}</dt>
              <dd className="mt-1 text-ink/75">
                {p.role} <span className="text-mist">Data involved: {p.data}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p>
          Data may also be disclosed where the law requires it, or to establish
          or defend a legal claim.
        </p>
      </LegalSection>

      <LegalSection heading="5. Where data is stored">
        <p>
          Contact messages and comments are stored on cloud infrastructure that
          may be located outside India. Where data is transferred outside India,
          it remains subject to this policy and to the safeguards offered by the
          provider concerned.
        </p>
      </LegalSection>

      <LegalSection heading="6. How long data is kept">
        <p>
          Contact messages are kept for up to {SITE.messageRetentionMonths}{" "}
          months from the date they are received, then deleted. Public comments
          are kept until they are removed by you or by the site operator.
          Technical server logs are retained for a short period by the hosting
          provider and then discarded.
        </p>
        <p>
          You can ask for your message or comment to be deleted earlier, and it
          will be removed unless there is a legal reason to keep it.
        </p>
      </LegalSection>

      <LegalSection heading="7. Your rights">
        <p>You can ask to:</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>see a copy of the personal data held about you;</li>
          <li>have inaccurate data corrected;</li>
          <li>have your data erased when it is no longer needed;</li>
          <li>withdraw consent you previously gave, at any time;</li>
          <li>nominate another person to exercise these rights on your behalf;</li>
          <li>raise a grievance about how your data has been handled.</li>
        </ul>
        <p>
          Send any request to{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            {SITE.email}
          </a>{" "}
          and it will be actioned within {SITE.responseDays} days. Withdrawing
          consent is as easy as giving it: one email is enough, and no reason is
          required.
        </p>
      </LegalSection>

      <LegalSection heading="8. Grievance redressal">
        <p>
          If you are unhappy with how a request was handled, write to the same
          address with the subject line &quot;Grievance&quot;. Grievances are
          acknowledged and answered within {SITE.responseDays} days.
        </p>
        <p>
          If you are not satisfied with the outcome, you have the right to
          complain to the Data Protection Board of India.
        </p>
      </LegalSection>

      <LegalSection heading="9. Security">
        <p>
          Reasonable technical and organisational safeguards are used to protect
          the data described above, including access controls that restrict the
          message and comment data to the site operator. No internet transmission
          or storage system can be guaranteed to be completely secure.
        </p>
        <p>
          If a personal data breach occurs that affects you, you will be informed
          as required by law.
        </p>
      </LegalSection>

      <LegalSection heading="10. Children">
        <p>
          This website is a professional portfolio and is not directed at
          children. Do not submit personal data through this site if you are
          under 18 years of age.
        </p>
      </LegalSection>

      <LegalSection heading="11. Changes to this policy">
        <p>
          This policy may be updated to reflect changes to the site or to the
          law. The revision date at the top of this page always shows the current
          version.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
