// Foto beras (REQ-INV-10): JPG/PNG, maksimal 2 MB
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: path.join(__dirname, "..", "uploads"),
  filename: (req, file, cb) => {
    const ext = file.mimetype === "image/png" ? ".png" : ".jpg";
    cb(null, `beras_${Number(req.params.id) || 0}_${Date.now()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (["image/jpeg", "image/png"].includes(file.mimetype)) return cb(null, true);
    cb(Object.assign(new Error("File harus JPG atau PNG"), { status: 400 }));
  }
});

module.exports = upload;
