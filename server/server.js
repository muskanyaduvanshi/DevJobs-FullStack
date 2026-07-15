require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const bcrypt = require("bcrypt");

const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const savedJobRoutes = require("./routes/savedJobRoutes");
const recruiterRoutes = require("./routes/recruiterRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// ---------- middleware ----------
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// serve uploaded resumes / profile pictures
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ---------- routes ----------
app.get("/api/health", (req, res) => res.json({ success: true, message: "DevJobs API is running" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/saved-jobs", savedJobRoutes);
app.use("/api/recruiters", recruiterRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

// ---------- bootstrap ----------
const PORT = process.env.PORT || 5000;

const ensureDefaultAdmin = async () => {
  const existing = await Admin.findOne();
  if (existing) return;
  const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || "ChangeMe123!", 10);
  await Admin.create({
    name: process.env.ADMIN_NAME || "Site Admin",
    email: (process.env.ADMIN_EMAIL || "admin@devjobs.com").toLowerCase(),
    password: hashed,
  });
  console.log(`Default admin created: ${process.env.ADMIN_EMAIL || "admin@devjobs.com"}`);
};

const start = async () => {
  await connectDB();
  await ensureDefaultAdmin();
  app.listen(PORT, () => console.log(`DevJobs API listening on port ${PORT}`));
};

start();

module.exports = app;
