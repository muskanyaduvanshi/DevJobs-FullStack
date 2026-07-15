const SavedJob = require("../models/SavedJob");
const Job = require("../models/Job");

// @route POST /api/saved-jobs/:jobId
const saveJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }
    const existing = await SavedJob.findOne({ userId: req.account._id, jobId });
    if (existing) {
      return res.status(400).json({ success: false, message: "Job is already saved" });
    }
    const saved = await SavedJob.create({ userId: req.account._id, jobId });
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "Job is already saved" });
    }
    next(err);
  }
};

// @route DELETE /api/saved-jobs/:jobId
const unsaveJob = async (req, res, next) => {
  try {
    const result = await SavedJob.findOneAndDelete({
      userId: req.account._id,
      jobId: req.params.jobId,
    });
    if (!result) {
      return res.status(404).json({ success: false, message: "Saved job not found" });
    }
    res.json({ success: true, message: "Job removed from saved list" });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/saved-jobs
const getSavedJobs = async (req, res, next) => {
  try {
    const savedJobs = await SavedJob.find({ userId: req.account._id })
      .populate("jobId")
      .sort({ savedAt: -1 });
    res.json({ success: true, data: savedJobs });
  } catch (err) {
    next(err);
  }
};

module.exports = { saveJob, unsaveJob, getSavedJobs };
