const imagekit = require("../config/imagekit");
const transporter = require("../config/mailer");
const File = require("../models/File");
const generateToken = require("../utils/generateToken");
const { getShareEmailTemplate } = require("../utils/emailTemplate");

// ─── Helper: Send emails fire-and-forget (non-blocking) ─────────────────────
const sendEmailsAsync = async ({ senderEmail, recipients, fileName, fileSize, shareLink, expiresAt }) => {
  try {
    await transporter.sendMail({
      from: `"FileShare 📦" <${process.env.MAIL_USER}>`,
      to: senderEmail,
      subject: `✅ Your file "${fileName}" was shared successfully!`,
      html: getShareEmailTemplate({ fileName, fileSize, senderEmail, shareLink, expiresAt, isRecipient: false }),
    });
  } catch (err) {
    console.error("Sender email failed:", err.message);
  }

  if (recipients.length > 0) {
    const recipientEmailPromises = recipients.map((email) =>
      transporter.sendMail({
        from: `"FileShare 📦" <${process.env.MAIL_USER}>`,
        to: email,
        subject: `📦 ${senderEmail} shared a file with you!`,
        html: getShareEmailTemplate({ fileName, fileSize, senderEmail, shareLink, expiresAt, isRecipient: true }),
      }).catch((err) => console.error(`Email to ${email} failed:`, err.message))
    );
    await Promise.allSettled(recipientEmailPromises);
  }
};

// ─── Upload File ────────────────────────────────────────────────────────────
const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded." });
    }

    const { senderEmail, recipientEmails } = req.body;

    if (!senderEmail) {
      return res
        .status(400)
        .json({ success: false, message: "Sender email is required." });
    }

    // Parse recipient emails (can be comma-separated string or JSON array)
    let recipients = [];
    if (recipientEmails) {
      if (typeof recipientEmails === "string") {
        try {
          recipients = JSON.parse(recipientEmails);
        } catch {
          recipients = recipientEmails
            .split(",")
            .map((e) => e.trim())
            .filter(Boolean);
        }
      } else if (Array.isArray(recipientEmails)) {
        recipients = recipientEmails;
      }
    }

    // Convert buffer to base64 — required by ImageKit SDK
    const base64File = req.file.buffer.toString("base64");
    const fileName = `${Date.now()}_${req.file.originalname}`;

    // Upload to ImageKit
    const uploadResponse = await imagekit.upload({
      file: base64File,
      fileName,
      folder: "/fileshare/uploads",
      useUniqueFileName: true,
      tags: ["zip", "fileshare"],
    });

    // Generate share token
    const shareToken = generateToken();

    // Create expiry date (7 days)
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    // Save to MongoDB
    await File.create({
      originalName: req.file.originalname,
      fileUrl: uploadResponse.url,
      fileId: uploadResponse.fileId,
      size: req.file.size,
      shareToken,
      senderEmail,
      recipientEmails: recipients,
      expiresAt,
    });

    const shareLink = `${process.env.FRONTEND_URL}/download/${shareToken}`;

    // Send emails in background (non-blocking — won't fail the response)
    sendEmailsAsync({
      senderEmail,
      recipients,
      fileName: req.file.originalname,
      fileSize: req.file.size,
      shareLink,
      expiresAt,
    });

    return res.status(201).json({
      success: true,
      message: "File uploaded and shared successfully!",
      data: {
        shareToken,
        shareLink,
        fileName: req.file.originalname,
        fileSize: req.file.size,
        expiresAt,
        recipientCount: recipients.length,
      },
    });
  } catch (error) {
    console.error("Upload Error:", error);

    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File too large. Maximum allowed size is 50MB.",
      });
    }

    return res
      .status(500)
      .json({ success: false, message: error.message || "Upload failed." });
  }
};


// ─── Get File by Token ───────────────────────────────────────────────────────
const getFile = async (req, res) => {
  try {
    const { token } = req.params;

    const file = await File.findOne({ shareToken: token });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found or the link has expired.",
      });
    }

    // Increment download counter
    file.downloadCount += 1;
    await file.save();

    return res.status(200).json({
      success: true,
      data: {
        originalName: file.originalName,
        fileUrl: file.fileUrl,
        size: file.size,
        senderEmail: file.senderEmail,
        expiresAt: file.expiresAt,
        downloadCount: file.downloadCount,
        uploadedAt: file.createdAt,
      },
    });
  } catch (error) {
    console.error("Get File Error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to retrieve file." });
  }
};

// ─── Delete File ─────────────────────────────────────────────────────────────
const deleteFile = async (req, res) => {
  try {
    const { token } = req.params;

    const file = await File.findOne({ shareToken: token });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found.",
      });
    }

    // Delete from ImageKit
    await imagekit.deleteFile(file.fileId);

    // Delete from MongoDB
    await File.deleteOne({ shareToken: token });

    return res.status(200).json({
      success: true,
      message: "File deleted successfully.",
    });
  } catch (error) {
    console.error("Delete File Error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete file." });
  }
};

module.exports = { uploadFile, getFile, deleteFile };
