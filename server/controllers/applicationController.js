const Application = require("../models/Application");
const Job = require("../models/Job");

// @route POST /api/applications/:jobId  (user only)
const applyToJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    const existing = await Application.findOne({ userId: req.account._id, jobId });
    if (existing) {
      return res.status(400).json({ success: false, message: "You have already applied to this job" });
    }

    const application = await Application.create({
      userId: req.account._id,
      jobId,
      resumeSnapshot: {
        fileName: req.account.resume?.fileName || "",
        filePath: req.account.resume?.filePath || "",
      },
    });

    res.status(201).json({ success: true, data: application });
  } catch (err) {
    // duplicate key race condition safety net
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "You have already applied to this job" });
    }
    next(err);
  }
};

// @route GET /api/applications/mine  (user only)
const getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ userId: req.account._id })
      .populate("jobId")
      .sort({ appliedDate: -1 });
    res.json({ success: true, data: applications });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/applications/status/:jobId  (user only) - quick check if applied
const getApplicationStatusForJob = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      userId: req.account._id,
      jobId: req.params.jobId,
    });
    res.json({ success: true, applied: !!application, application: application || null });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/applications/job/:jobId  (recruiter who owns the job, or admin)
const getApplicantsForJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }
    if (req.userRole === "recruiter" && String(job.postedBy) !== String(req.account._id)) {
      return res.status(403).json({ success: false, message: "You can only view applicants for your own jobs" });
    }
    const applications = await Application.find({ jobId: req.params.jobId })
      .populate("userId", "name email profilePicture resume skills location")
      .sort({ appliedDate: -1 });
    res.json({ success: true, data: applications });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/applications/:id/status  (recruiter who owns the job, or admin)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Applied", "Under Review", "Interview Scheduled", "Rejected", "Selected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const application = await Application.findById(req.params.id).populate("jobId");
    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }
    if (
      req.userRole === "recruiter" &&
      String(application.jobId.postedBy) !== String(req.account._id)
    ) {
      return res.status(403).json({ success: false, message: "Not authorized to update this application" });
    }

    application.status = status;
    await application.save();
    res.json({ success: true, data: application });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  applyToJob,
  getMyApplications,
  getApplicationStatusForJob,
  getApplicantsForJob,
  updateApplicationStatus,
};
