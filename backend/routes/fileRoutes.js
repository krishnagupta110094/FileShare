const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multer");
const { uploadFile, getFile, deleteFile } = require("../controllers/fileController");

// Multer error handler wrapper
const handleUpload = (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || "File upload error.",
      });
    }
    next();
  });
};

// Routes
router.post("/upload", handleUpload, uploadFile);
router.get("/:token", getFile);
router.delete("/:token", deleteFile);

module.exports = router;
