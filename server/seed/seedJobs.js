// Run with: npm run seed (from inside /server)
// Wipes and re-populates the Jobs collection with sample data so the
// frontend has something to display out of the box.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Job = require("../models/Job");
const jobsData = require("./jobsData");

const run = async () => {
  await connectDB();
  await Job.deleteMany({ postedBy: null });
  const created = await Job.insertMany(jobsData);
  console.log(`Seeded ${created.length} jobs.`);
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
