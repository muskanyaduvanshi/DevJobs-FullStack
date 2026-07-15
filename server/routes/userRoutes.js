const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const { uploadResume, uploadProfilePicture } = require("../middleware/upload");
const {
  getProfile,
  updateProfile,
  uploadProfilePicture: uploadProfilePictureCtrl,
  uploadResume: uploadResumeCtrl,
  deleteResume,
} = require("../controllers/userController");

const router = express.Router();

router.use(protect, authorize("user"));

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post("/profile-picture", uploadProfilePicture.single("profilePicture"), uploadProfilePictureCtrl);
router.post("/resume", uploadResume.single("resume"), uploadResumeCtrl);
router.delete("/resume", deleteResume);

module.exports = router;
