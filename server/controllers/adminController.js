const User = require("../models/User");
const Recruiter = require("../models/Recruiter");
const Job = require("../models/Job");
const Application = require("../models/Application");

// @route GET /api/admin/stats
const getStats = async (req, res, next) => {
  try {
    const [users, recruiters, jobs, applications] = await Promise.all([
      User.countDocuments(),
      Recruiter.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
    ]);
    res.json({ success: true, data: { users, recruiters, jobs, applications } });
  } catch (err) {
    next(err);
  }
};

// ---------- USERS ----------

// @route GET /api/admin/users?search=
const getUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = {};
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ name: regex }, { email: regex }];
    }
    const users = await User.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/admin/users/:id
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    next(err);
  }
};

// ---------- RECRUITERS ----------

// @route GET /api/admin/recruiters?search=
const getRecruiters = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = {};
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ name: regex }, { email: regex }, { companyName: regex }];
    }
    const recruiters = await Recruiter.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: recruiters });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/admin/recruiters/:id
const deleteRecruiter = async (req, res, next) => {
  try {
    const recruiter = await Recruiter.findByIdAndDelete(req.params.id);
    if (!recruiter) {
      return res.status(404).json({ success: false, message: "Recruiter not found" });
    }
    res.json({ success: true, message: "Recruiter deleted" });
  } catch (err) {
    next(err);
  }
};

// ---------- JOBS ----------

// @route GET /api/admin/jobs
const getAllJobsAdmin = async (req, res, next) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json({ success: true, data: jobs });
  } catch (err) {
    next(err);
  }
};

// ---------- APPLICATIONS ----------

// @route GET /api/admin/applications
const getAllApplications = async (req, res, next) => {
  try {
    const applications = await Application.find()
      .populate("userId", "name email")
      .populate("jobId", "position company")
      .sort({ appliedDate: -1 });
    res.json({ success: true, data: applications });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getStats,
  getUsers,
  deleteUser,
  getRecruiters,
  deleteRecruiter,
  getAllJobsAdmin,
  getAllApplications,
};
