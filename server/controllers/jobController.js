const Job = require("../models/Job");

// @route GET /api/jobs
// Supports: search (title/company/location), location, contract, workMode,
// category, experience, salaryMin, salaryMax, sort, page, limit
const getJobs = async (req, res, next) => {
  try {
    const {
      search,
      location,
      contract,
      workMode,
      category,
      experience,
      salaryMin,
      salaryMax,
      sort,
      page = 1,
      limit = 12,
    } = req.query;

    const filter = { isActive: true };

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ position: regex }, { company: regex }, { location: regex }];
    }
    if (location && location.trim()) {
      filter.location = new RegExp(location.trim(), "i");
    }
    if (contract) {
      filter.contract = { $in: contract.split(",") };
    }
    if (workMode) {
      filter.workMode = { $in: workMode.split(",") };
    }
    if (category) {
      filter.category = new RegExp(category.trim(), "i");
    }
    if (experience) {
      filter.experience = new RegExp(experience.trim(), "i");
    }
    if (salaryMin || salaryMax) {
      filter.salaryMax = { $gte: Number(salaryMin) || 0 };
      if (salaryMax) filter.salaryMin = { $lte: Number(salaryMax) };
    }

    let sortOption = { postedAt: -1 }; // Newest first (default)
    if (sort === "oldest") sortOption = { postedAt: 1 };
    if (sort === "salary-high") sortOption = { salaryMax: -1 };
    if (sort === "salary-low") sortOption = { salaryMin: 1 };

    const pageNum = Math.max(Number(page) || 1, 1);
    const limitNum = Math.max(Number(limit) || 12, 1);
    const skip = (pageNum - 1) * limitNum;

    const [jobs, total] = await Promise.all([
      Job.find(filter).sort(sortOption).skip(skip).limit(limitNum),
      Job.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: jobs,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/jobs/:id
const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate("postedBy", "companyName companyLogo companyWebsite");
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }
    res.json({ success: true, data: job });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/jobs (recruiter or admin)
const createJob = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (req.userRole === "recruiter") {
      payload.postedBy = req.account._id;
      payload.company = payload.company || req.account.companyName;
      payload.logo = payload.logo || req.account.companyLogo;
      payload.website = payload.website || req.account.companyWebsite;
    }
    const job = await Job.create(payload);
    res.status(201).json({ success: true, data: job });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/jobs/:id (recruiter who owns it, or admin)
const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }
    if (req.userRole === "recruiter" && String(job.postedBy) !== String(req.account._id)) {
      return res.status(403).json({ success: false, message: "You can only edit your own job posts" });
    }
    Object.assign(job, req.body);
    await job.save();
    res.json({ success: true, data: job });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/jobs/:id (recruiter who owns it, or admin)
const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }
    if (req.userRole === "recruiter" && String(job.postedBy) !== String(req.account._id)) {
      return res.status(403).json({ success: false, message: "You can only delete your own job posts" });
    }
    await job.deleteOne();
    res.json({ success: true, message: "Job deleted" });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/jobs/recruiter/mine (recruiter only)
const getMyJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ postedBy: req.account._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: jobs });
  } catch (err) {
    next(err);
  }
};

module.exports = { getJobs, getJobById, createJob, updateJob, deleteJob, getMyJobs };
