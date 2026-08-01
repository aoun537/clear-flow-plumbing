import { NextResponse } from "next/server";
import { leadSubmissionSchema } from "@/lib/validators";
import { isRateLimited } from "@/lib/rate-limit";
import { sendLeadNotification } from "@/lib/resend";

/** Always run this fresh — it must never be statically cached. */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

    if (isRateLimited(ip, 3, 60 * 60 * 1000)) {
      return NextResponse.json(
        { error: "Too many submissions. Please call us instead." },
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
      // Don't leak configuration state to the client, but do tell them the
      // submission didn't land so they can phone instead of assuming it worked.
      return NextResponse.json(
        { error: "We couldn't send your request. Please call us directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please call us directly." },
      { status: 500 }
    );
  }
}
