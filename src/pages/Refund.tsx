import { Link } from "react-router";
import LegalLayout, { LegalSection } from "@/components/legal/LegalLayout";
import { SITE } from "@/data/site";

export default function Refund() {
  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      intro="This policy explains the position on refunds and cancellations, both for this website and for any paid work agreed separately."
    >
      <LegalSection heading="1. Nothing is sold on this website">
        <p>
          This website is an informational portfolio. It has no shop, no
          checkout, no subscriptions and no paid downloads. Nothing is bought or
          paid for through this site, so there is no purchase made here that could
          be refunded.
        </p>
        <p>
          Because no goods or services are sold through the site, the refund
          obligations that apply to online marketplaces do not arise from using
          it.
        </p>
      </LegalSection>

      <LegalSection heading="2. Paid work agreed separately">
        <p>
          If you engage the operator for freelance or contract work, that
          engagement is governed by the written proposal, statement of work or
          contract you agree with them. Where such a document exists, its terms on
          fees, deposits, cancellation and refunds take priority over this page.
        </p>
        <p>
          Where there is no written agreement, the following default position
          applies:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            A booking deposit secures time in the schedule and becomes
            non-refundable once work has started, because that time can no longer
            be offered to anyone else.
          </li>
          <li>
            Fees paid in advance for work that has not yet been carried out are
            refunded on a pro-rata basis for the portion not yet earned.
          </li>
          <li>
            Completed and delivered milestones are not refundable, since the work
            has already been handed over.
          </li>
          <li>
            Either side may cancel with {7} days written notice. On cancellation,
            work completed up to that date is invoiced and payable.
          </li>
        </ul>
        <p>
          These defaults are indicative only and can always be varied by a written
          agreement between the parties.
        </p>
      </LegalSection>

      <LegalSection heading="3. How to request a cancellation or refund">
        <p>
          Email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            {SITE.email}
          </a>{" "}
          with your name, the date of the engagement or payment, and what you are
          asking for. Requests are acknowledged within 3 working days and answered
          within {SITE.responseDays} days.
        </p>
        <p>
          Approved refunds are returned through the same payment method used for
          the original payment, normally within 10 working days of approval.
        </p>
      </LegalSection>

      <LegalSection heading="4. Your statutory rights">
        <p>
          Nothing on this page limits any right you have under the Consumer
          Protection Act, 2019 or any other law that cannot be excluded by
          agreement.
        </p>
      </LegalSection>

      <LegalSection heading="5. Related documents">
        <p>
          See also the{" "}
          <Link
            to="/terms"
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            Terms &amp; Conditions
          </Link>{" "}
          and the{" "}
          <Link
            to="/privacy"
            className="underline decoration-white/25 underline-offset-4 hover:text-neon"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
