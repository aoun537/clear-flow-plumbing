import type { Metadata } from "next";
import Link from "next/link";
import { businessConfig, addressOneLine } from "@/config/business";

const { identity, contact } = businessConfig;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${identity.name} collects, uses and protects your personal data.`,
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div id="content" className="max-w-[760px] mx-auto px-4 md:px-6 py-20 md:py-28 pt-20">
      <Link
        href="/"
        className="text-sm font-medium text-brand hover:text-brand-dark underline underline-offset-4"
      >
        ← Back to site
      </Link>

      <h1 className="text-fluid-h2 font-bold text-fg mt-6 mb-3">
        Privacy Policy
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
          <strong>⚠️ Template — review before publishing.</strong> This is a
          starting point, not legal advice. Check it reflects what you actually
          do with customer data, and have it reviewed if you&apos;re unsure. The
          ICO publishes free guidance for small businesses at{" "}
          <a
            href="https://ico.org.uk/for-organisations/"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            ico.org.uk
          </a>
          .
        </p>
      </div>

      <div className="prose-headings:font-bold prose-headings:text-fg space-y-8 text-fg/75 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-fg mb-2">Who we are</h2>
          <p>
            {identity.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates
            this website. Our registered address is {addressOneLine}. For any
            privacy question, contact us at{" "}
            <a href={contact.emailHref} className="text-brand underline">
              {contact.email}
            </a>{" "}
            or {contact.phone.display}.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">
            What data we collect
          </h2>
          <p>
            When you submit our quote form we collect your name, phone number,
            postcode, and optionally your email address, preferred appointment
            time and a description of the work needed. We also record the IP
            address of the submission, used only to limit spam.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">
            Why we use it, and our lawful basis
          </h2>
          <p>
            We use this information solely to respond to your enquiry and to
            carry out any work you subsequently ask us to do. Our lawful basis
            is <strong>legitimate interests</strong> — responding to an enquiry
            you initiated — and, where you go on to book work,{" "}
            <strong>performance of a contract</strong>.
          </p>
          <p className="mt-3">
            We do not use your details for marketing unless you separately ask
            us to, and we never sell your data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">Who we share it with</h2>
          <p>
            Form submissions are delivered to our inbox by Resend, our email
            provider. We use Vercel to host the site. Both process data on our
            behalf under contract. We do not share your details with anyone
            else except where legally required.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">How long we keep it</h2>
          <p>
            {/* PLACEHOLDER — set a retention period you can actually honour. */}
            Enquiries that don&apos;t lead to work are deleted within 12 months.
            Records relating to completed work are kept for 6 years to meet
            accounting and warranty obligations.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">Your rights</h2>
          <p>
            You have the right to access the personal data we hold about you, to
            have it corrected or erased, to restrict or object to how we use it,
            and to request a copy in a portable format. To exercise any of
            these, email{" "}
            <a href={contact.emailHref} className="text-brand underline">
              {contact.email}
            </a>
            .
          </p>
          <p className="mt-3">
            If you&apos;re unhappy with how we&apos;ve handled your data you can
            complain to the Information Commissioner&apos;s Office at{" "}
            <a
              href="https://ico.org.uk/make-a-complaint/"
              className="text-brand underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              ico.org.uk/make-a-complaint
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-fg mb-2">Cookies</h2>
          <p>
            This site sets no advertising or analytics cookies. The map shown in
            our footer is embedded from Google Maps, which may set its own
            cookies when it loads — see Google&apos;s privacy policy for
            details.
          </p>
        </section>
      </div>
    </div>
  );
}
