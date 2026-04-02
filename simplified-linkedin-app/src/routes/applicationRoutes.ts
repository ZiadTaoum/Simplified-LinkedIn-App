import express from "express"
import { applyToJob, getApplications, updateApplicationStatus } from "../controllers/applicationController"

const router = express.Router()

router.post("/", applyToJob)
router.get("/", getApplications)
router.put("/:id", updateApplicationStatus)

export default router