import { Request, Response } from 'express';
import Application from "../models/Application"
import User from "../models/User"
import Job from "../models/Job"

export const applyToJob = async (req: Request, res: Response) => {
  try {
    const { userId, jobId } = req.body;

    // Check if user and job exist
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({ userId, jobId });
    if (existingApplication) {
      return res.status(400).json({ error: "Already applied to this job" });
    }

    const application = new Application({ userId, jobId });
    await application.save();
    res.status(201).json(application);
  } catch (error) {
    console.error('Error applying to job:', error);
    res.status(500).json({ error: "Error applying to job" });
  }
}

export const getApplications = async (req: Request, res: Response) => {
  try {
    const applications = await Application.find().populate('userId').populate('jobId');
    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ error: "Error fetching applications" });
  }
}

export const updateApplicationStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const application = await Application.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }
    res.json(application);
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({ error: "Error updating application" });
  }
}