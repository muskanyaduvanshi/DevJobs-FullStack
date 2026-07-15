const Recruiter = require("../models/Recruiter");

// @route GET /api/recruiters/profile
const getRecruiterProfile = async (req, res) => {
  res.json({ success: true, recruiter: req.account });
};

// @route PUT /api/recruiters/profile
const updateRecruiterProfile = async (req, res, next) => {
  try {
    const allowedFields = ["name", "companyName", "companyWebsite", "companyLogo"];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    const recruiter = await Recruiter.findByIdAndUpdate(req.account._id, updates, {
      new: true,
      runValidators: true,
    });
    res.json({ success: true, recruiter });
  } catch (err) {
    next(err);
  }
};

module.exports = { getRecruiterProfile, updateRecruiterProfile };
