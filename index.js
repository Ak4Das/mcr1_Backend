// Connect To Database
import connectDB from "./db/db.connect.js"
await connectDB()

// CREATE SERVER
import express from "express"
const app = express()

// CORS CODE
import cors from "cors"
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
}
app.use(cors(corsOptions))
app.use(express.json())

// ROUTES
import jobRoutes from "./routes/Job.routes.js"
app.use("/api/jobs", jobRoutes)

// Error Handler Middleware
import globalErrorMiddleware from "./middlewares/globalError.middleware.js"
app.use(globalErrorMiddleware)

// START SERVER
app.listen(3000, () => {
  console.log("Server started at port : ", 3000)
})
