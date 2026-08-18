const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "application/zip",
    "application/x-zip",
    "application/x-zip-compressed",
    "application/octet-stream",
    "application/x-compress",
    "application/x-compressed",
    "multipart/x-zip",
  ];

  const isZip =
    allowedMimeTypes.includes(file.mimetype) ||
    file.originalname.toLowerCase().endsWith(".zip");

  if (isZip) {
    cb(null, true);
  } else {
    cb(
      new Error("Only ZIP files are supported. Please upload a .zip file."),
      false
    );
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB
  },
  fileFilter,
});

module.exports = upload;
