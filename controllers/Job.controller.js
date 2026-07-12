import {
  fetchAllJobs,
  fetchJobsById,
  postJob,
  updateJobById,
  deleteJobById,
} from "../services/Job.service.js"
import { asyncHandler } from "../utility/asyncHandler.js"

export const getAllJobs = asyncHandler(fetchAllJobs)

export const getAllJobsById = asyncHandler(fetchJobsById)

export const createJob = asyncHandler(postJob)

export const updateJob = asyncHandler(updateJobById)

export const deleteJob = asyncHandler(deleteJobById)
