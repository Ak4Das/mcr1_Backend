import express from "express"
const router = express.Router()

import {
  getAllJobs,
  getAllJobsById,
  createJob,
  updateJob,
  deleteJob,
} from "../controllers/Job.controller.js"

router.get("/", getAllJobs)

router.get("/:id", getAllJobsById)

router.post("/", createJob)

router.put("/:id", updateJob)

router.delete("/:id", deleteJob)

export default router
