import { Resend } from 'resend';
import AppError from '../utils/AppError.js';

const isPlaceholder = (value) => /^(YOUR_|REPLACE_|CHANGE_ME)/i.test(value || '');

export const maskEmail = (email = '') => {
  const [local = '', domain = ''] = String(email).trim().split('@');
  if (!domain) return '***';
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
};

export const isEmailConfigured = () => {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();
  return Boolean(
    apiKey && from && !isPlaceholder(apiKey) && !isPlaceholder(from)
  );
};

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const buildPasswordResetHtml = ({ fullName, resetUrl }) => {
  const safeName = escapeHtml(fullName || 'Member');
  const safeUrl = escapeHtml(resetUrl);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reset Your Password — GRINDSPACE FITNESS</title>
</head>
<body style="margin:0;padding:0;background-color:#090909;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#090909;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#171717;border:1px solid #292929;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px;border-bottom:1px solid #292929;background-color:#111111;">
              <span style="display:inline-block;background-color:#C6FF00;color:#090909;font-weight:700;font-size:16px;width:32px;height:32px;line-height:32px;text-align:center;border-radius:8px;vertical-align:middle;">G</span>
              <span style="margin-left:10px;font-size:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#FFFFFF;vertical-align:middle;">GRINDSPACE <span style="color:#C6FF00;">FITNESS</span></span>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#C6FF00;">PASSWORD RECOVERY</p>
              <h1 style="margin:0 0 16px 0;font-size:24px;line-height:1.25;font-weight:700;text-transform:uppercase;color:#FFFFFF;">RESET YOUR PASSWORD</h1>
              <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#A3A3A3;">
                Hi ${safeName}, we received a request to reset the password for your Grindspace Fitness account. Click the button below to choose a new password.
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0;">
                <tr>
                  <td align="center" style="border-radius:10px;background-color:#C6FF00;">
                    <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#090909;text-decoration:none;">
                      RESET PASSWORD
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 12px 0;font-size:13px;line-height:1.5;color:#A3A3A3;">
                This link expires in <strong style="color:#FFFFFF;">15 minutes</strong> and can only be used once. If you did not request a password reset, you can safely ignore this email.
              </p>
              <p style="margin:16px 0 0 0;padding-top:16px;border-top:1px solid #292929;font-size:11px;line-height:1.5;color:#A3A3A3;word-break:break-all;">
                If the button does not work, copy and paste this link into your browser:<br />
                <a href="${safeUrl}" style="color:#C6FF00;text-decoration:underline;">${safeUrl}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #292929;background-color:#111111;font-size:11px;color:#A3A3A3;">
              BUILT BY DISCIPLINE. DEFINED BY GRIND.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

export const sendPasswordResetEmail = async ({ toEmail, fullName, resetUrl }) => {
  if (!isEmailConfigured()) {
    console.warn('[PasswordReset][Resend] Email service is not configured (missing RESEND_API_KEY or EMAIL_FROM).');
    throw new AppError(
      'Email delivery service (RESEND_API_KEY, EMAIL_FROM) is not configured yet.',
      503
    );
  }

  const fromAddress = process.env.EMAIL_FROM.trim();
  const fromDomain = fromAddress.includes('@') ? fromAddress.split('@')[1] : 'unknown';

  try {
    const resend = new Resend(process.env.RESEND_API_KEY.trim());
    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [toEmail],
      subject: 'Reset Your Grindspace Fitness Password',
      html: buildPasswordResetHtml({ fullName, resetUrl }),
    });

    if (error) {
      console.error('[PasswordReset][Resend] Send rejected:', {
        name: error.name,
        statusCode: error.statusCode,
        message: error.message,
        fromDomain,
        to: maskEmail(toEmail),
      });
      throw new AppError('Unable to send password reset email right now.', 502);
    }

    console.info('[PasswordReset][Resend] Email accepted:', {
      emailId: data?.id || null,
      fromDomain,
      to: maskEmail(toEmail),
    });
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    console.error('[PasswordReset][Resend] Unexpected transport error:', {
      name: err?.name,
      message: err?.message,
      fromDomain,
      to: maskEmail(toEmail),
    });
    throw new AppError('Unable to send password reset email right now.', 502);
  }
};
