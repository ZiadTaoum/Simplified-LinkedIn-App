import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/database"
import userRoutes from "./routes/userRoutes"
import jobRoutes from "./routes/jobRoutes"
import applicationRoutes from "./routes/applicationRoutes"

dotenv.config()

const app = express()

app.use(express.json())
app.use(express.static('public'))

connectDB()

app.use("/api/users", userRoutes)
app.use("/api/jobs", jobRoutes)
app.use("/api/applications", applicationRoutes)

app.get("/", (req,res)=>{
  res.json({message:"API running"})
})

app.listen(3000, ()=>{
  console.log("Server running on port 3000")
})