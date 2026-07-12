import JobSchema from "../models/Job.schema.js"

export const fetchAllJobs = async function (req, res) {
  try {
    const { search } = req.query

    const filters = {}

    if (search) {
      filters.jobTitle = { $regex: search, $options: "i" }
    }

    const jobs = await JobSchema.find(filters).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      message: "Jobs fetched successfully",
      respondedData: jobs,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

export const fetchJobsById = async (req, res) => {
  try {
    const job = await JobSchema.findById(req.params.id)
    if (!job) {
      return res.status(400).json({ message: "Job not found" })
    }

    res.status(200).json({
      success: true,
      message: "Job fetched successfully",
      respondedData: job,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

export const postJob = async function (req, res) {
  try {
    if (!req.body) {
      return res
        .status(400)
        .json({ success: false, message: "Request body is missing" })
    }

    const {
      jobTitle,
      companyName,
      location,
      salary,
      jobType,
      jobDescription,
      qualifications,
    } = req.body

    if (
      !jobTitle ||
      !companyName ||
      !location ||
      !salary ||
      !jobType ||
      !jobDescription ||
      !qualifications
    ) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" })
    }

    if (!Array.isArray(qualifications)) {
      return res.status(400).json({
        success: false,
        message: "qualifications must be an array of strings",
      })
    }

    const newJob = await JobSchema({
      jobTitle,
      companyName,
      location,
      salary: Number(salary),
      jobType,
      jobDescription,
      qualifications,
    })

    await newJob.save()

    res.status(200).json({
      success: true,
      message: "Job posted successfully",
      respondedData: newJob,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

export const updateJobById = async function (req, res) {
  try {
    if (!req.body) {
      return res
        .status(400)
        .json({ success: false, message: "Request body is missing" })
    }

    const {
      jobTitle,
      companyName,
      location,
      salary,
      jobType,
      jobDescription,
      qualifications,
    } = req.body

    if (
      !jobTitle ||
      !companyName ||
      !location ||
      !salary ||
      !jobType ||
      !jobDescription ||
      !qualifications
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill in all required fields" })
    }

    if (!Array.isArray(qualifications)) {
      return res.status(400).json({
        success: false,
        message: "qualifications must be an array of strings",
      })
    }

    const updatedJob = await JobSchema.findByIdAndUpdate(
      req.params.id,
      {
        jobTitle,
        companyName,
        location,
        salary: Number(salary),
        jobType,
        jobDescription,
        qualifications,
      },
      { returnDocument: "after", runValidators: true },
    )

    if (!updatedJob) {
      return res.status(400).json({ success: false, message: "Job not found" })
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      respondedData: updatedJob,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

export const deleteJobById = async function (req, res) {
  try {
    const deletedJob = await JobSchema.findByIdAndDelete(req.params.id)
    if (!deletedJob) {
      return res.status(400).json({ success: false, message: "Job not found" })
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
      respondedData: deletedJob,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}
