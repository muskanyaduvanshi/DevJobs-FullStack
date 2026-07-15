const path = require("path");
const fs = require("fs");
const User = require("../models/User");

// @route GET /api/users/profile
const getProfile = async (req, res) => {
  res.json({ success: true, user: req.account });
};

// @route PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ["name", "location", "about", "skills", "education", "experience"];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.account._id, updates, {
      new: true,
      runValidators: true,
    });
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/users/profile-picture
const uploadProfilePicture = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image file uploaded" });
    }
    const relativePath = `/uploads/profile-pictures/${req.file.filename}`;

    // clean up old picture from disk if it exists
    if (req.account.profilePicture) {
      const oldPath = path.join(__dirname, "..", req.account.profilePicture);
      fs.existsSync(oldPath) && fs.unlink(oldPath, () => {});
    }

    const user = await User.findByIdAndUpdate(
      req.account._id,
      { profilePicture: relativePath },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/users/resume
const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No PDF file uploaded" });
    }
    const relativePath = `/uploads/resumes/${req.file.filename}`;

    if (req.account.resume && req.account.resume.filePath) {
      const oldPath = path.join(__dirname, "..", req.account.resume.filePath);
      fs.existsSync(oldPath) && fs.unlink(oldPath, () => {});
    }

    const user = await User.findByIdAndUpdate(
      req.account._id,
      {
        resume: {
          fileName: req.file.originalname,
          filePath: relativePath,
          uploadedAt: new Date(),
        },
      },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/users/resume
const deleteResume = async (req, res, next) => {
  try {
    if (req.account.resume && req.account.resume.filePath) {
      const oldPath = path.join(__dirname, "..", req.account.resume.filePath);
      fs.existsSync(oldPath) && fs.unlink(oldPath, () => {});
    }
    const user = await User.findByIdAndUpdate(
      req.account._id,
      { resume: { fileName: "", filePath: "", uploadedAt: null } },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfilePicture,
  uploadResume,
  deleteResume,
};
