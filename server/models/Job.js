const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    company: String,
    role: String,
    status: String,
    applicationDate: Date,
    interviewDate: Date,
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
