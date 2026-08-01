import { Resend } from "resend";
import { businessConfig } from "@/config/business";
import type { LeadSubmission } from "@/lib/validators";

const apiKey = process.env.RESEND_API_KEY;

/** Instantiated lazily so a missing key doesn't crash the build. */
const resend = apiKey ? new Resend(apiKey) : null;

/**
 * Escape user-supplied text before putting it in HTML email.
 * Without this, a submitted name like `<img onerror=...>` is injected straight
 * into the email you open. Never interpolate raw form input into markup.
 */
function esc(value: string | null | undefined): string {
  if (!value) return "—";
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string | null | undefined) {
  return `<tr>
    <td style="padding:8px 12px;background:#F8FAFC;font-weight:600;width:150px;">${esc(label)}</td>
    <td style="padding:8px 12px;">${esc(value)}</td>
  </tr>`;
}

export async function sendLeadNotification(lead: LeadSubmission) {
  const to = process.env.RESEND_TO_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!resend || !to || !from) {
    // Surfaced in the server logs; the caller decides how to respond.
    console.error(
      "[resend] Missing RESEND_API_KEY / RESEND_FROM_EMAIL / RESEND_TO_EMAIL"
    );
    return { success: false as const, reason: "not_configured" as const };
  }

  const isUrgent = /emergency/i.test(lead.serviceType);

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      // Lets you reply straight to the customer from your inbox.
      ...(lead.email ? { replyTo: lead.email } : {}),
      subject: `${isUrgent ? "🚨 URGENT — " : ""}New enquiry: ${lead.name} (${lead.serviceType})`,
      html: `<div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;">
        <h2 style="color:#0F172A;border-bottom:3px solid #06B6D4;padding-bottom:8px;">
          ${isUrgent ? "🚨 Urgent enquiry" : "New enquiry"}
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;color:#0F172A;">
          ${row("Name", lead.name)}
          ${row("Phone", lead.phone)}
          ${row("Email", lead.email)}
          ${row("Service", lead.serviceType)}
          ${row("Postcode", lead.postcode)}
          ${row("Preferred date", lead.preferredDate)}
          ${row("Message", lead.message)}
        </table>
        <p style="margin-top:20px;font-size:12px;color:#64748B;">
          Sent from ${esc(businessConfig.identity.name)} website.
        </p>
      </div>`,
    });

    if (error) {
      console.error("[resend] send failed:", error);
      return { success: false as const, reason: "send_failed" as const };
    }

    return { success: true as const };
  } catch (error) {
    console.error("[resend] threw:", error);
    return { success: false as const, reason: "send_failed" as const };
  }
}
