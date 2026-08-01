import { NextResponse } from "next/server";
import { leadSubmissionSchema } from "@/lib/validators";
import { isRateLimited } from "@/lib/rate-limit";
import { sendLeadNotification } from "@/lib/resend";
import { businessConfig } from "@/config/business";

/** Always run this fresh — it must never be statically cached. */
export const dynamic = "force-dynamic";

const PHONE = businessConfig.contact.phone.display;

/** Submissions allowed per IP per hour. Spam protection without blocking a
 *  genuine customer who resends after a typo. */
const MAX_PER_HOUR = 5;

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

    if (isRateLimited(ip, MAX_PER_HOUR, 60 * 60 * 1000)) {
      return NextResponse.json(
        {
          error: `You've already sent several requests. Please call us on ${PHONE}.`,
          code: "rate_limited",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = leadSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the form and try again.",
          details: parsed.error.issues.map((i) => ({
            field: i.path.join("."),
            message: i.message,
          })),
        },
        { status: 400 }
      );
    }

    const lead = parsed.data;

    // Honeypot: a filled `company` field means a bot. Return 201 so the bot
    // thinks it succeeded and doesn't retry, but don't email anyone.
    if (lead.company) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const result = await sendLeadNotification(lead);

    if (!result.success) {
      // Never claim success we didn't get — the customer needs to know their
      // message didn't land. `code` is a stable, non-sensitive hint: it says
      // WHICH failure occurred without leaking keys or config values.
      return NextResponse.json(
        {
          error: `We couldn't send your request. Please call us on ${PHONE}.`,
          code: result.reason, // "not_configured" | "send_failed"
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[api/leads] unhandled:", err);
    return NextResponse.json(
      {
        error: `Something went wrong. Please call us on ${PHONE}.`,
        code: "server_error",
      },
      { status: 500 }
    );
  }
}
