interface Env {
  BREVO_API_KEY: string;
  BREVO_LIST_ID: string;
}

function buildConfirmationEmail(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>Welcome to the Sevia Waitlist</title>
</head>
<body style="margin:0;padding:0;background-color:#0d0d1f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0d0d1f;">
<tr><td align="center" style="padding:0;">

  <!-- Gradient top glow -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr><td style="height:200px;background:linear-gradient(180deg,#1a1545 0%,#0d0d1f 100%);">&nbsp;</td></tr>
  </table>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin-top:-160px;position:relative;">

    <!-- Logo -->
    <tr><td align="center" style="padding:0 24px 36px;">
      <a href="https://sevia.io" style="text-decoration:none;">
        <img src="https://sevia.io/android-chrome-192x192.png" width="40" height="40" alt="Sevia" style="display:block;border-radius:10px;margin:0 auto 12px;" />
        <span style="color:#e8e8f4;font-size:18px;font-weight:700;letter-spacing:-0.02em;">Sevia</span>
      </a>
    </td></tr>

    <!-- Main Card -->
    <tr><td style="padding:0 24px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#161630;border:1px solid #262650;border-radius:16px;">
      <tr><td style="padding:48px 40px;">

        <!-- Badge -->
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 28px;">
        <tr><td style="background-color:#1e1e42;border:1px solid #2e2e58;border-radius:20px;padding:6px 18px;">
          <span style="display:inline-block;width:7px;height:7px;background-color:#22c55e;border-radius:50%;margin-right:8px;vertical-align:middle;"></span>
          <span style="font-size:12px;color:#8888b0;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;">You're in</span>
        </td></tr>
        </table>

        <!-- Heading -->
        <h1 style="margin:0 0 16px;text-align:center;font-size:28px;font-weight:800;line-height:1.2;letter-spacing:-0.03em;color:#e4e4f4;">
          You're in. We'll be in touch.
        </h1>

        <!-- Description -->
        <p style="margin:0 0 36px;text-align:center;color:#7474a0;font-size:15px;line-height:1.7;">
          Thanks for signing up for early access to Sevia. We're building envelope budgeting that actually works &mdash; and you'll be among the first to try it.
        </p>

        <!-- Divider -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td style="border-top:1px solid #262650;padding-top:32px;"></td></tr>
        </table>

        <!-- What's Coming -->
        <p style="margin:0 0 24px;color:#b8b8d4;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">What's coming</p>

        <!-- Feature list -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td width="3" style="background-color:#4f46e5;border-radius:2px;"></td>
            <td style="padding:12px 0 12px 18px;">
              <p style="margin:0 0 2px;color:#d4d4ec;font-size:14px;font-weight:600;">Envelope Budgeting</p>
              <p style="margin:0;color:#5c5c88;font-size:13px;line-height:1.5;">Assign every dollar a purpose. When it's gone, it's gone.</p>
            </td>
          </tr>
          <tr><td colspan="2" style="height:16px;"></td></tr>
          <tr>
            <td width="3" style="background-color:#4f46e5;border-radius:2px;"></td>
            <td style="padding:12px 0 12px 18px;">
              <p style="margin:0 0 2px;color:#d4d4ec;font-size:14px;font-weight:600;">Automatic Bank Sync</p>
              <p style="margin:0;color:#5c5c88;font-size:13px;line-height:1.5;">Connect accounts and import transactions automatically.</p>
            </td>
          </tr>
          <tr><td colspan="2" style="height:16px;"></td></tr>
          <tr>
            <td width="3" style="background-color:#4f46e5;border-radius:2px;"></td>
            <td style="padding:12px 0 12px 18px;">
              <p style="margin:0 0 2px;color:#d4d4ec;font-size:14px;font-weight:600;">Savings Goals</p>
              <p style="margin:0;color:#5c5c88;font-size:13px;line-height:1.5;">Set targets, track progress, hit milestones.</p>
            </td>
          </tr>
          <tr><td colspan="2" style="height:16px;"></td></tr>
          <tr>
            <td width="3" style="background-color:#4f46e5;border-radius:2px;"></td>
            <td style="padding:12px 0 12px 18px;">
              <p style="margin:0 0 2px;color:#d4d4ec;font-size:14px;font-weight:600;">Privacy First</p>
              <p style="margin:0;color:#5c5c88;font-size:13px;line-height:1.5;">Your financial data stays yours. No ads, no selling data.</p>
            </td>
          </tr>
        </table>

        <!-- CTA Button -->
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:36px auto 0;">
        <tr><td align="center" style="background-color:#4f46e5;border-radius:10px;">
          <a href="https://sevia.io" style="display:inline-block;padding:14px 40px;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;letter-spacing:-0.01em;">
            Visit Sevia
          </a>
        </td></tr>
        </table>

      </td></tr>
      </table>
    </td></tr>

    <!-- Footer -->
    <tr><td style="padding:36px 24px 48px;text-align:center;">
      <p style="margin:0 0 8px;color:#3e3e60;font-size:13px;">
        Free during beta &middot; No spam, ever
      </p>
      <p style="margin:0 0 16px;color:#2e2e4a;font-size:12px;">
        &copy; 2026 Sevia. All rights reserved.
      </p>
      <p style="margin:0;">
        <a href="https://sevia.io/privacy/" style="color:#3e3e60;font-size:11px;text-decoration:none;">Privacy</a>
        <span style="color:#2e2e4a;">&nbsp;&nbsp;&middot;&nbsp;&nbsp;</span>
        <a href="https://sevia.io/terms/" style="color:#3e3e60;font-size:11px;text-decoration:none;">Terms</a>
      </p>
    </td></tr>

  </table>

</td></tr>
</table>

</body>
</html>`;
}

async function sendConfirmationEmail(apiKey: string, to: string): Promise<void> {
  await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'Sevia', email: 'service@sevia.io' },
      to: [{ email: to }],
      subject: "You're on the Sevia waitlist!",
      htmlContent: buildConfirmationEmail(),
    }),
  });
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { BREVO_API_KEY, BREVO_LIST_ID } = context.env;

  if (!BREVO_API_KEY || !BREVO_LIST_ID) {
    return Response.json({ error: 'Server misconfigured' }, { status: 500 });
  }

  let email: string;
  try {
    const body = await context.request.json<{ email?: string }>();
    email = body.email?.trim().toLowerCase() ?? '';
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Invalid email' }, { status: 400 });
  }

  const res = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: {
      'api-key': BREVO_API_KEY,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email,
      listIds: [Number(BREVO_LIST_ID)],
      updateEnabled: true,
    }),
  });

  if (res.ok || res.status === 204) {
    context.waitUntil(sendConfirmationEmail(BREVO_API_KEY, email));
    return Response.json({ ok: true }, { status: 201 });
  }

  const error = await res.text();
  console.error(`Brevo API error: ${res.status} ${error}`);

  if (res.status === 400 && error.includes('already exist')) {
    return Response.json({ ok: true }, { status: 201 });
  }

  return Response.json({ error: 'Failed to subscribe' }, { status: 502 });
};
