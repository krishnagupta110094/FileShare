/**
 * Formats bytes to a human-readable string
 */
const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

/**
 * Returns styled HTML email for file share notification
 */
const getShareEmailTemplate = ({
  fileName,
  fileSize,
  senderEmail,
  shareLink,
  expiresAt,
  isRecipient = true,
}) => {
  const formattedSize = formatFileSize(fileSize);
  const expiryDate = new Date(expiresAt).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>FileShare Notification</title>
</head>
<body style="margin:0;padding:0;background-color:#0f0f1a;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f0f1a;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#1a1a2e,#16213e);border-radius:16px;overflow:hidden;border:1px solid #7c3aed33;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(90deg,#7c3aed,#a855f7);padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#fff;font-size:28px;font-weight:800;letter-spacing:-0.5px;">
                📦 FileShare
              </h1>
              <p style="margin:8px 0 0;color:#e9d5ff;font-size:14px;">
                ${isRecipient ? "Someone shared a file with you!" : "Your file was shared successfully!"}
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <p style="color:#c4b5fd;font-size:15px;margin:0 0 24px;">
                ${
                  isRecipient
                    ? `<strong style="color:#a855f7;">${senderEmail}</strong> has shared a ZIP file with you via FileShare.`
                    : `Your file has been successfully shared. Recipients have been notified.`
                }
              </p>

              <!-- File Card -->
              <div style="background:#1e1e3f;border:1px solid #7c3aed44;border-radius:12px;padding:24px;margin-bottom:28px;">
                <div style="display:flex;align-items:center;gap:16px;">
                  <div style="font-size:40px;">🗜️</div>
                  <div>
                    <p style="margin:0;color:#fff;font-size:16px;font-weight:700;">${fileName}</p>
                    <p style="margin:4px 0 0;color:#7c3aed;font-size:13px;">ZIP Archive • ${formattedSize}</p>
                  </div>
                </div>
                <hr style="border:none;border-top:1px solid #7c3aed33;margin:16px 0;" />
                <p style="margin:0;color:#a78bfa;font-size:12px;">
                  ⏳ This link expires on <strong style="color:#c4b5fd;">${expiryDate}</strong>
                </p>
              </div>

              <!-- Download Button -->
              <div style="text-align:center;margin-bottom:32px;">
                <a href="${shareLink}"
                   style="display:inline-block;background:linear-gradient(90deg,#7c3aed,#a855f7);color:#fff;text-decoration:none;padding:14px 40px;border-radius:50px;font-size:15px;font-weight:700;letter-spacing:0.3px;box-shadow:0 4px 20px #7c3aed66;">
                  ⬇️ Download File
                </a>
              </div>

              <!-- Share Link -->
              <div style="background:#0f0f1a;border-radius:8px;padding:12px 16px;margin-bottom:24px;">
                <p style="margin:0 0 6px;color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:1px;">Or copy this link</p>
                <p style="margin:0;color:#a855f7;font-size:13px;word-break:break-all;">${shareLink}</p>
              </div>

              <p style="color:#4b5563;font-size:12px;text-align:center;margin:0;">
                Powered by <strong style="color:#7c3aed;">FileShare</strong> — Fast. Secure. Simple.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#0d0d1a;padding:20px 40px;text-align:center;">
              <p style="margin:0;color:#374151;font-size:11px;">
                If you did not expect this email, please ignore it. Links expire automatically after 7 days.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
};

module.exports = { getShareEmailTemplate };
