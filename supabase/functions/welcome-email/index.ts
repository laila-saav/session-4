import "@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (req) => {
  // Verify request method
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const payload = await req.json();

    // Database webhook sends the record in payload
    const record = payload.record;
    const oldRecord = payload.old_record;

    // Only send when email_confirmed_at changes from null to a value
    if (!record?.email_confirmed_at || oldRecord?.email_confirmed_at) {
      return new Response(JSON.stringify({ skipped: true }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    const email = record.email;
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not set");
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Laila <laila@harpercarrollai.com>",
        to: [email],
        subject: "Welcome to HarperCarroll AI",
        html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; background-color:#fffcf5; font-family:'Inter', -apple-system, BlinkMacSystemFont, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#fffcf5; padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px; background:#ffffff; border:1px solid #e8e0d6; border-radius:16px; overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="padding:32px 40px; border-bottom:1px solid #e8e0d6;">
              <span style="font-size:20px; font-weight:700; color:#0030ff; letter-spacing:-0.02em;">HarperCarroll AI</span>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h1 style="margin:0 0 16px; font-size:28px; font-weight:700; color:#0030ff; letter-spacing:-0.02em; line-height:1.2;">
                Welcome aboard!
              </h1>
              <p style="margin:0 0 20px; font-size:16px; color:#5a6278; line-height:1.6;">
                Your email is confirmed and your account is ready. You now have access to our AI learning resources.
              </p>
              <p style="margin:0 0 32px; font-size:16px; color:#5a6278; line-height:1.6;">
                We're excited to help you on your AI journey — no fluff, no hype, just rigorous technical education explained clearly.
              </p>
              <!-- CTA Button -->
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border-radius:999px; border:2px solid #ff5c17;">
                    <a href="https://harpercarrollai.com" style="display:inline-block; padding:14px 28px; font-size:15px; font-weight:600; color:#ff5c17; text-decoration:none; font-family:'Inter', -apple-system, sans-serif;">
                      Get Started &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px; border-top:1px solid #e8e0d6; text-align:center;">
              <p style="margin:0; font-size:13px; color:#5a6278;">
                &copy; 2026 HarperCarroll AI. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Resend error:", data);
      return new Response(JSON.stringify({ error: data }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true, id: data.id }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Error:", err.message);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
