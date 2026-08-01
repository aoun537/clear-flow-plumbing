"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Send, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { leadSubmissionSchema, type LeadSubmission } from "@/lib/validators";
import { serviceTypes } from "@/config/content";
import { businessConfig } from "@/config/business";

const { contact, hours } = businessConfig;

/* Shared control styling — one place to tune the whole form's look. */
const control =
  "w-full h-10 px-3 rounded-lg bg-fg/[0.04] border border-fg/10 text-sm text-fg " +
  "placeholder:text-fg/30 outline-none transition-colors " +
  "focus:border-brand focus:bg-fg/[0.07] focus:ring-2 focus:ring-brand/25";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="block text-[11px] font-medium uppercase tracking-wide text-fg/45 mb-1"
      >
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-[11px] text-emergency mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadSubmission>({
    resolver: zodResolver(leadSubmissionSchema),
    defaultValues: { company: "" },
  });

  const onSubmit = async (data: LeadSubmission) => {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        toast.error(
          body.error ?? "Something went wrong. Please call us directly."
        );
        return;
      }

      toast.success("Request sent — we'll be in touch shortly.");
      setSubmitted(true);
      reset();
    } catch {
      // Network failure — never claim success.
      toast.error(
        `Couldn't reach our server. Please call ${contact.phone.display}.`
      );
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-fg/10 bg-card/80 backdrop-blur-xl p-5 shadow-lift">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <CheckCircle className="w-11 h-11 text-brand mb-3" />
          <p className="text-base font-semibold text-fg">Thank you!</p>
          <p className="text-sm text-fg/55 mt-1">
            We&apos;ve got your request and will be in touch shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 text-sm font-medium text-brand hover:text-brand-dark underline underline-offset-4"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-fg/10 bg-card/80 backdrop-blur-xl p-5 shadow-lift">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-fg leading-tight">
          Get your free quote
        </h3>
        <p className="text-xs text-fg/50 mt-0.5">
          No obligation — we&apos;ll come back to you fast.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
        {/* Paired fields keep the form short enough to sit inside the hero */}
        <div className="grid grid-cols-2 gap-3">
          <Field id="name" label="Name *" error={errors.name?.message}>
            <input
              id="name"
              autoComplete="name"
              placeholder="Jane Smith"
              aria-invalid={!!errors.name}
              className={control}
              {...register("name")}
            />
          </Field>

          <Field id="phone" label="Phone *" error={errors.phone?.message}>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="07700 900000"
              aria-invalid={!!errors.phone}
              className={control}
              {...register("phone")}
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field
            id="postcode"
            label="Postcode *"
            error={errors.postcode?.message}
          >
            <input
              id="postcode"
              autoComplete="postal-code"
              autoCapitalize="characters"
              placeholder="AB1 2CD"
              aria-invalid={!!errors.postcode}
              className={control}
              {...register("postcode")}
            />
          </Field>

          <Field id="email" label="Email" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="optional"
              aria-invalid={!!errors.email}
              className={control}
              {...register("email")}
            />
          </Field>
        </div>

        <Field
          id="serviceType"
          label="What do you need? *"
          error={errors.serviceType?.message}
        >
          <select
            id="serviceType"
            aria-invalid={!!errors.serviceType}
            defaultValue=""
            className={`${control} appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-9`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
            {...register("serviceType")}
          >
            <option value="" disabled>
              Select a service…
            </option>
            {serviceTypes.map((opt) => (
              <option key={opt} value={opt} className="bg-card text-fg">
                {opt}
              </option>
            ))}
            <option value="Other" className="bg-card text-fg">
              Other
            </option>
          </select>
        </Field>

        <Field
          id="message"
          label="Tell us about the problem"
          error={errors.message?.message}
        >
          <textarea
            id="message"
            rows={2}
            placeholder="Optional — a sentence is plenty"
            className={`${control} h-auto py-2 resize-none`}
            {...register("message")}
          />
        </Field>

        {/* Honeypot — hidden from humans, catches naive bots. */}
        <div className="absolute left-[-9999px]" aria-hidden="true">
          <label htmlFor="company">Company (leave blank)</label>
          <input
            id="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("company")}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-brand text-brand-foreground text-sm font-semibold transition-all hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/20 active:scale-[0.99] disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Get my free quote
            </>
          )}
        </button>

        {hours.emergencyAvailable && (
          <a
            href={contact.phone.href}
            className="flex items-center justify-center gap-1.5 text-xs text-fg/50 hover:text-emergency transition-colors pt-0.5"
          >
            <Phone className="w-3.5 h-3.5 text-emergency" />
            Emergency?{" "}
            <span className="font-semibold text-emergency">
              {contact.phone.display}
            </span>
          </a>
        )}
      </form>
    </div>
  );
}
