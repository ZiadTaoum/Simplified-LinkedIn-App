import { Request, Response } from 'express';
import User from "../models/User"

export const createUser = async (req: Request, res: Response) => {
  try{
    const { email } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User with this email already exists" });
    }
    const user = new User(req.body)
    await user.save()
    res.status(201).json(user)
  }catch(error){
    console.error('Error creating user:', error)
    res.status(500).json({error:"Error creating user"})
  }
}

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find()
    res.json(users)
  } catch (error) {
    console.error('Error fetching users:', error)
    res.status(500).json({ error: "Error fetching users" })
  }
}