import { NextRequest, NextResponse } from "next/server";
import { db } from "@/prisma/db";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { getJob } from "@/config/jobs";

const resendApiKey = process.env.RESEND_API_KEY;
const infoEmail = process.env.INFO_EMAIL || siteConfig.infoEmail;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const DB_TIMEOUT_MS = 30000;
const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB, like PwC/Appinventiv
const ALLOWED_RESUME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function withTimeout<T>(
  promise: Promise<T>,
  ms: number,
  label: string,
): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`${label} timed out after ${ms}ms`)),
      ms,
    );
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function verifyRecaptcha(token: string | undefined): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // reCAPTCHA not configured — allow (dev fallback)
  if (!token) {
    // reCAPTCHA disabled on frontend — allow submission
    console.warn("reCAPTCHA token missing — frontend has reCAPTCHA disabled");
    return true;
  }
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
    });
    const data = (await res.json()) as { success?: boolean; score?: number };
    if (!data.success || (data.score ?? 0) < 0.3) {
      console.warn(
        `reCAPTCHA rejected (score ${data.score ?? "n/a"})`,
      );
      return false;
    }
    return true;
  } catch (err) {
    // Network failure to Google: fail closed only when we can't verify.
    console.warn("reCAPTCHA verification unavailable:", err);
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      jobSlug,
      totalExperience,
      noticePeriod,
      ctc,
      companyName,
      location,
      skills,
      linkedin,
      coverNote,
      resumeName,
      resumeContentType,
      resumeData,
      recaptchaToken,
    } = body as Record<string, string | undefined>;

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !totalExperience ||
      !resumeName ||
      !resumeContentType ||
      !resumeData
    ) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 },
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Enter a valid email address" },
        { status: 400 },
      );
    }

    if (!ALLOWED_RESUME_TYPES.has(resumeContentType)) {
      return NextResponse.json(
        {
          success: false,
          message: "Resume must be PDF, DOC or DOCX",
        },
        { status: 400 },
      );
    }

    let resumeBuffer: Buffer;
    try {
      resumeBuffer = Buffer.from(resumeData, "base64");
    } catch {
      return NextResponse.json(
        { success: false, message: "Resume data is malformed" },
        { status: 400 },
      );
    }
    if (resumeBuffer.length > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { success: false, message: "Resume must be 5 MB or less" },
        { status: 400 },
      );
    }

    if (!(await verifyRecaptcha(recaptchaToken))) {
      return NextResponse.json(
        { success: false, message: "Verification failed, please try again" },
        { status: 400 },
      );
    }

    const job = jobSlug ? getJob(jobSlug) : undefined;

    // Persist
    let application;
    try {
      application = await withTimeout(
        db.orm.public.CareerApplication.create({
          fullName: fullName.slice(0, 200),
          email: email.slice(0, 200),
          phone: phone?.trim() ? phone.slice(0, 50) : null,
          jobSlug: jobSlug ? jobSlug.slice(0, 100) : null,
          totalExperience: totalExperience.slice(0, 100),
          noticePeriod: noticePeriod ? noticePeriod.slice(0, 100) : null,
          ctc: ctc ? ctc.slice(0, 100) : null,
          companyName: companyName?.trim()
            ? companyName.slice(0, 200)
            : null,
          location: location?.trim() ? location.slice(0, 200) : null,
          skills: skills?.trim() ? skills.slice(0, 1000) : null,
          linkedin: linkedin?.trim() ? linkedin.slice(0, 500) : null,
          coverNote: coverNote?.trim() ? coverNote.slice(0, 2000) : null,
          resumeName: resumeName.slice(0, 255),
          resumeContentType: resumeContentType.slice(0, 100),
          resumeData: String(resumeData),
        }),
        DB_TIMEOUT_MS,
        "application save",
      );
      console.log("New career application saved to DB:", application.id);
    } catch (dbError) {
      const errMsg =
        dbError instanceof Error ? dbError.message : String(dbError);
      console.warn("DB save failed:", errMsg);
      application = null;
    }

    if (resend) {
      try {
        const rows: Array<[string, string]> = [
          ["Role", job?.title ?? "Open application"],
          ["Phone", phone?.trim() || "Not provided"],
          ["Total experience", totalExperience],
          ["Notice period", noticePeriod || "Not specified"],
          ["Expected CTC", ctc?.trim() ? `${ctc} LPA` : "Not specified"],
          ["Current / last company", companyName?.trim() || "—"],
          ["Location", location?.trim() || "—"],
          ["Key skills", skills?.trim() || "—"],
          ["LinkedIn", linkedin?.trim() || "—"],
        ];

        const rowsHtml = rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:600;width:160px;">${label}</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${escapeHtml(value)}</td></tr>`,
          )
          .join("");

        await resend.emails.send({
          from: `Fonder Digital <${siteConfig.infoEmail}>`,
          to: [infoEmail],
          subject: `New Career Application — ${fullName}${job ? ` (${job.title})` : ""}`,
          attachments: [
            {
              filename: resumeName,
              content: resumeData,
              contentType: resumeContentType,
            },
          ],
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; color: #1a1a1a;">
              <p style="margin: 0 0 8px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #b45309; font-weight: 700;">New Career Application</p>
              <h2 style="margin: 0 0 20px 0; font-size: 18px; font-weight: 700;">${escapeHtml(fullName)} — ${escapeHtml(job?.title ?? "Open application")}</h2>
              <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
                <tr><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:600;width:160px;">Email</td><td style="padding:8px 0;border-bottom:1px solid #eee;"><a href="mailto:${escapeHtml(email)}" style="color:#b45309;text-decoration:none;">${escapeHtml(email)}</a></td></tr>
                ${rowsHtml}
              </table>
              ${coverNote?.trim() ? `<div style="background:#faf8f5;border-left:3px solid #b45309;padding:16px;margin-top:16px;"><p style="margin:0;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#888;font-weight:600;margin-bottom:8px;">Cover note</p><p style="margin:0;font-size:14px;line-height:1.7;color:#333;">${escapeHtml(coverNote).replace(/\n/g, "<br/>")}</p></div>` : ""}
              <p style="margin:24px 0 4px 0;font-size:12px;color:#aaa;">Application ID: ${application?.id || "N/A"} · Resume attached (${escapeHtml(resumeName)}) · ${new Date().toLocaleString()}</p>
            </div>
          `,
        });

        await resend.emails.send({
          from: `Fonder Digital <${siteConfig.infoEmail}>`,
          to: [email],
          subject: "We've received your application — Fonder Digital",
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1a;">
              <div style="text-align:center;padding:24px 0 20px;border-bottom:1px solid #f0ebe4;">
                <img src="https://fonderdigital.com/images/fonderdigital-logo.svg" alt="Fonder Digital" style="height:32px;width:auto;" />
              </div>
              <div style="padding:32px;">
                <p style="margin:0 0 12px 0;font-size:16px;color:#666;">Hi ${escapeHtml(fullName.split(" ")[0])},</p>
                <p style="margin:0 0 20px 0;font-size:15px;line-height:1.65;color:#333;">
                  Thank you for applying to <strong>Fonder Digital</strong>${job ? ` for the <strong>${escapeHtml(job.title)}</strong> role` : ""}. We've received your details and your CV. A senior team member reviews every application personally, and you'll hear from us within <strong>3 business days</strong> with next steps.
                </p>
                <div style="background:#faf8f5;border-radius:8px;padding:20px 24px;border:1px solid #f0ebe4;">
                  <p style="margin:0 0 4px 0;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#b45309;font-weight:700;">What to expect</p>
                  <p style="margin:0;font-size:14px;line-height:1.6;color:#444;">
                    If you're a fit, we'll schedule a short 30-minute call to talk about the role and what we're building. No automated screens — it's a real conversation with the people you'd work with.
                  </p>
                </div>
                <p style="margin:24px 0 0 0;font-size:12px;color:#aaa;">Application ID: ${application?.id || "N/A"} · ${infoEmail}</p>
              </div>
            </div>
          `,
        });

        console.log(
          "Career application emails sent to",
          email,
          "and",
          infoEmail,
        );
      } catch (emailError) {
        const errMsg =
          emailError instanceof Error ? emailError.message : String(emailError);
        console.error("CRITICAL: Application email delivery FAILED:", errMsg);
      }
    } else {
      console.log("Resend not configured — skipping email delivery");
    }

    return NextResponse.json(
      {
        success: true,
        message: application
          ? "Application submitted successfully"
          : "Application received",
        applicationId: application?.id,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Career Application API Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 },
    );
  }
}
