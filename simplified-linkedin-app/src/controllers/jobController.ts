import { Request, Response } from 'express';
import Job from "../models/Job"

export const createJob = async (req: Request, res: Response) => {
  try {
    const job = new Job(req.body)
    await job.save()
    res.status(201).json(job)
  } catch (error) {
    console.error('Error creating job:', error)
    res.status(500).json({ error: "Error creating job" })
  }
}

export const getJobs = async (req: Request, res: Response) => {
  try {
    const jobs = await Job.find()
    res.json(jobs)
  } catch (error) {
    console.error('Error fetching jobs:', error)
    res.status(500).json({ error: "Error fetching jobs" })
  }
}

export const getJobById = async (req: Request, res: Response) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) {
      return res.status(404).json({ error: "Job not found" })
    }
    res.json(job)
  } catch (error) {
    console.error('Error fetching job:', error)
    res.status(500).json({ error: "Error fetching job" })
  }
}

export const updateJob = async (req: Request, res: Response) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!job) {
      return res.status(404).json({ error: "Job not found" })
    }
    res.json(job)
  } catch (error) {
    console.error('Error updating job:', error)
    res.status(500).json({ error: "Error updating job" })
  }
}

export const deleteJob = async (req: Request, res: Response) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id)
    if (!job) {
      return res.status(404).json({ error: "Job not found" })
    }
    res.json({ message: "Job deleted" })
  } catch (error) {
    console.error('Error deleting job:', error)
    res.status(500).json({ error: "Error deleting job" })
  }
}