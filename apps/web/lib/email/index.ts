// Email service using Resend
// Install: pnpm add resend

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailOptions) {
  if (process.env.NODE_ENV === "development") {
    console.log(`[EMAIL] To: ${to}\nSubject: ${subject}\n${html}`);
    return { id: "dev-email-id" };
  }

  // Resend integration
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);
  return resend.emails.send({
    from: process.env.FROM_EMAIL ?? "noreply@example.com",
    to,
    subject,
    html,
  });
}

export async function sendLeadNotification(lead: {
  name: string;
  email: string;
  company?: string | null;
  message: string;
}) {
  return sendEmail({
    to: process.env.SALES_EMAIL ?? process.env.FROM_EMAIL ?? "sales@example.com",
    subject: `New Lead: ${lead.name}${lead.company ? ` from ${lead.company}` : ""}`,
    html: `
      <h2>New Lead Submission</h2>
      <p><strong>Name:</strong> ${lead.name}</p>
      <p><strong>Email:</strong> ${lead.email}</p>
      ${lead.company ? `<p><strong>Company:</strong> ${lead.company}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${lead.message}</p>
    `,
  });
}

export async function sendApplicationConfirmation({
  to,
  name,
  jobTitle,
}: {
  to: string;
  name: string;
  jobTitle: string;
}) {
  return sendEmail({
    to,
    subject: `Application Received — ${jobTitle}`,
    html: `
      <h2>Thank You for Applying, ${name}!</h2>
      <p>We've received your application for the <strong>${jobTitle}</strong> position at StructurePro Engineering.</p>
      <p>Our team will review your application and be in touch within 5–7 business days.</p>
      <p>Best regards,<br/>StructurePro HR Team</p>
    `,
  });
}
