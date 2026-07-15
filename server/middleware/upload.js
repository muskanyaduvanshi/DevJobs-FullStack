const multer = require("multer");
const path = require("path");
const fs = require("fs");

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const resumeDir = path.join(__dirname, "..", "uploads", "resumes");
const profilePicDir = path.join(__dirname, "..", "uploads", "profile-pictures");
ensureDir(resumeDir);
ensureDir(profilePicDir);

const buildStorage = (destination) =>
  multer.diskStorage({
    destination: (req, file, cb) => cb(null, destination),
    filename: (req, file, cb) => {
      const unique = `${req.account._id}-${Date.now()}${path.extname(file.originalname)}`;
      cb(null, unique);
    },
  });

const resumeFileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") return cb(null, true);
  cb(new Error("Only PDF files are allowed for resumes"));
};

const imageFileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) return cb(null, true);
  cb(new Error("Only image files are allowed for profile pictures"));
};

const uploadResume = multer({
  storage: buildStorage(resumeDir),
  fileFilter: resumeFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

const uploadProfilePicture = multer({
  storage: buildStorage(profilePicDir),
  fileFilter: imageFileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});

module.exports = { uploadResume, uploadProfilePicture };
