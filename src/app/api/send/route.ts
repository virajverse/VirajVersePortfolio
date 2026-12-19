import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { isSameOriginRequest } from "@/lib/admin-auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { NextRequest } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const Email = z.object({
  fullName: z.string().trim().min(2, "Full name is invalid!").max(120),
  email: z.string().trim().email({ message: "Email is invalid!" }).max(200),
  message: z.string().trim().min(10, "Message is too short!").max(5000),
});

const RATE_LIMIT_WINDOW = 5 * 60 * 1000;
const MAX_EMAILS = 3;

export async function POST(req: NextRequest) {
  try {
    if (!isSameOriginRequest(req)) {
      return Response.json({ error: "Forbidden origin" }, { status: 403 });
    }

    const ip = getClientIp(req);
    if (!checkRateLimit(`contact-email:${ip}`, MAX_EMAILS, RATE_LIMIT_WINDOW)) {
      return Response.json(
        { error: "Too many email requests. Please wait 5 minutes." },
        { status: 429 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "Email service is not configured." },
        { status: 503 }
      );
    }
    const resend = new Resend(apiKey);
    const body = await req.json();
    const {
      success: zodSuccess,
      data: zodData,
      error: zodError,
    } = Email.safeParse(body);
    if (!zodSuccess)
      return Response.json({ error: zodError?.issues?.[0]?.message || "Invalid input" }, { status: 400 });

    const { data: resendData, error: resendError } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [config.email],
      subject: "Contact me from portfolio",
      react: EmailTemplate({
        fullName: zodData.fullName,
        email: zodData.email,
        message: zodData.message,
      }),
    });

    if (resendError) {
      return Response.json({ error: "Failed to send email." }, { status: 502 });
    }

    return Response.json({ success: true, id: resendData?.id ?? null });
  } catch {
    return Response.json({ error: "Failed to process email request." }, { status: 500 });
  }
}
