import mongoose from "mongoose"

const jobSchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      trim: true,
      required: [true, "Job title is required"],
    },
    companyName: {
      type: String,
      trim: true,
      required: [true, "Company name is required"],
    },
    location: {
      type: String,
      trim: true,
      required: [true, "Location is required"],
    },
    salary: {
      type: Number,
      min: [0, "Salary must be a positive number"],
      required: [true, "Salary is required"],
    },
    jobType: {
      type: String,
      required: [true, "Job type is required"],
      enum: [
        "Full-time (On-site)",
        "Part-time (On-site)",
        "Full-time (Remote)",
        "Part-time (Remote)",
      ],
    },
    jobDescription: {
      type: String,
      required: [true, "Job description is required"],
    },
    qualifications: {
      type: [String],
      required: [true, "Qualifications are required"],
    },
  },
  { timestamps: true },
)

const Job = mongoose.model("Job", jobSchema)

export default Job
