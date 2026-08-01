import type { Metadata } from "next";
import Link from "next/link";
import { businessConfig } from "@/config/business";

const { identity, contact, trust } = businessConfig;

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms under which ${identity.name} provides services.`,
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <div id="content" className="max-w-[760px] mx-auto px-4 md:px-6 py-20 md:py-28 pt-20">
      <Link
        href="/"
        className="text-sm font-medium text-brand hover:text-brand-dark underline underline-offset-4"
      >
        ← Back to site
      </Link>

      <h1 className="text-fluid-h2 font-bold text-fg mt-6 mb-3">
        Terms of Service
      </h1>
      <p className="text-sm text-fg/50 mb-8">
        Last updated:{" "}
        {new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 mb-10">
        <p className="text-sm text-amber-900">
          <strong>⚠️ Template — review before publishing.</strong> These terms
          are a starting point, not legal advice. They must match how you
          actually quote, charge and guarantee work. Consumer contracts carry
          statutory rights you cannot exclude — have a professional check this
          before you rely on it.
        </p>
      </div>

      <div className="space-y-8 text-fg/75 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-fg mb-2">1. Who we are</h2>
          <p>
            These terms apply to services provided by {identity.legalName}.
            Contact us at {contact.phone.display} or{" "}
            <a href={contact.emailHref} className="text-brand underline">
              {contact.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">
            2. Quotes and estimates
          </h2>
          <p>
            Quotes given through this website are indicative until we have
            inspected the work. A firm quote is provided before work begins and
            is valid for 30 days. Where additional work is discovered, we will
            agree it with you before proceeding.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">3. Our guarantee</h2>
          <p>
            Our workmanship is guaranteed for {trust.warrantyMonths} months from
            completion. If the same fault recurs within that period as a result
            of our work, we will return and rectify it at no charge. The
            guarantee does not cover damage from misuse, third-party
            interference, or unrelated faults.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">
            4. Cancellation and your statutory rights
          </h2>
          <p>
            Where you book as a consumer away from our premises, you normally
            have 14 days to cancel under the Consumer Contracts Regulations
            2013. If you ask us to start emergency work within that period, you
            may be charged for work already carried out. Nothing in these terms
            affects your statutory rights under the Consumer Rights Act 2015.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">5. Payment</h2>
          <p>
            {/* PLACEHOLDER — set your real payment terms. */}
            Payment is due on completion unless otherwise agreed in writing.
            Commercial accounts may be invoiced on agreed terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">6. Liability</h2>
          <p>
            We carry public liability insurance. We do not exclude or limit our
            liability for death or personal injury caused by negligence, for
            fraud, or for anything else that cannot lawfully be excluded.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">7. Complaints</h2>
          <p>
            If something isn&apos;t right, contact us first at{" "}
            <a href={contact.emailHref} className="text-brand underline">
              {contact.email}
            </a>{" "}
            and we&apos;ll aim to resolve it within 14 days.
          </p>
        </section>
      </div>
    </div>
  );
}
