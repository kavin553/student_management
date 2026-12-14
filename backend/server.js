
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import studentRoutes from './routes/studentRoutes.js'

const app = express()

// Allow local Vite development ports
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    /\.onrender\.com$/
  ]
}))

app.use(express.json())

app.use('/api/students', studentRoutes)

// Error handling
app.use((err, req, res, next) => {
  if (err.code === 11000) {
    const field =
      Object.keys(err.keyValue ?? {})[0] === 'email'
        ? 'Email'
        : 'Roll number'

    return res.status(409).json({
      message: `${field} already exists`
    })
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: Object.values(err.errors)
        .map((e) => e.message)
        .join(', ')
    })
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      message: 'Invalid student id'
    })
  }

  if (err.status && err.status < 500) {
    return res.status(err.status).json({
      message: err.message
    })
  }

  console.error(err)

  res.status(500).json({
    message: 'Server error'
  })
})

// Connect MongoDB
await connectDB()

// Local development only
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000

  app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`)
  })
}

// Export Express app for Vercel
export default app
