import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // STARTTLS
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

/**
 * Send a branded HTML welcome email to a newly registered user.
 * If sending fails the error is logged but NOT thrown — registration
 * should still succeed even when the mail server is unreachable.
 */
export async function sendRegistrationEmail(
  to: string,
  name: string
): Promise<void> {
  const htmlBody = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to Vital Fitness Studio</title>
</head>
<body style="margin:0;padding:0;background-color:#0A0A0A;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0A0A0A;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#1C1C1E;border-radius:12px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background-color:#E63946;padding:40px 30px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:32px;font-weight:800;letter-spacing:1px;">
                VITAL FITNESS STUDIO
              </h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.9);font-size:14px;letter-spacing:2px;text-transform:uppercase;">
                Your Fitness Journey Starts Now
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 30px;">
              <h2 style="margin:0 0 16px;color:#E63946;font-size:24px;font-weight:700;">
                Welcome, ${name}! 🎉
              </h2>

              <p style="margin:0 0 20px;color:#E0E0E0;font-size:16px;line-height:1.7;">
                Thank you for registering with <strong style="color:#E63946;">Vital Fitness Studio</strong>.
                Your account has been created successfully and you're now part of our fitness community!
              </p>

              <p style="margin:0 0 20px;color:#E0E0E0;font-size:16px;line-height:1.7;">
                We're thrilled to have you on board. Whether you're looking to build strength,
                improve flexibility, or achieve your personal best — we've got everything you need
                to reach your goals.
              </p>

              <!-- Confirmation Box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                <tr>
                  <td style="background-color:#0A0A0A;border-left:4px solid #E63946;border-radius:8px;padding:20px 24px;">
                    <p style="margin:0 0 4px;color:#E63946;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">
                      Registration Confirmed ✅
                    </p>
                    <p style="margin:0;color:#B0B0B0;font-size:14px;line-height:1.6;">
                      Your account is active and ready to use. Log in anytime to explore our plans,
                      classes and exclusive member features.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <hr style="border:none;border-top:1px solid #333;margin:28px 0;" />

              <!-- Gym Details -->
              <h3 style="margin:0 0 16px;color:#ffffff;font-size:18px;font-weight:600;">
                📍 Visit Us
              </h3>

              <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:8px;">
                <tr>
                  <td style="padding:6px 0;color:#B0B0B0;font-size:14px;width:100px;vertical-align:top;">Address</td>
                  <td style="padding:6px 0;color:#E0E0E0;font-size:14px;">123 Fitness Street, Gym City, GC 56001</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#B0B0B0;font-size:14px;vertical-align:top;">Phone</td>
                  <td style="padding:6px 0;color:#E0E0E0;font-size:14px;">+91 98765 43210</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#B0B0B0;font-size:14px;vertical-align:top;">Hours</td>
                  <td style="padding:6px 0;color:#E0E0E0;font-size:14px;">
                    Mon – Sat: 5:00 AM – 10:00 PM<br/>
                    Sunday: 6:00 AM – 12:00 PM
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#0A0A0A;padding:24px 30px;text-align:center;">
              <p style="margin:0 0 4px;color:#666;font-size:12px;">
                © ${new Date().getFullYear()} Vital Fitness Studio. All rights reserved.
              </p>
              <p style="margin:0;color:#555;font-size:11px;">
                You received this email because you registered at Vital Fitness Studio.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  try {
    await transporter.sendMail({
      from: `"Vital Fitness Studio" <${process.env.GMAIL_USER}>`,
      to,
      subject: 'Welcome to Vital Fitness Studio! 🏋️',
      html: htmlBody,
    });
    console.log(`✅ Welcome email sent to ${to}`);
  } catch (error) {
    // Log but don't throw — registration must still succeed
    console.error('❌ Failed to send welcome email:', error);
  }
}
