import express from 'express';
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/db.js';
import userRouter from './routes/userRoute.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';


// App config
const app = express()
const PORT = process.env.PORT || 5000
connectDB();


// Middlewares
app.use(express.json())
app.use(cors())

// API endpoints
app.get('/', (req, res) => {
  res.json({ 
    success: true, 
    message: "API is Live!",
    timestamp: new Date().toISOString()
  })
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
});

app.use('/api/user', userRouter)

// Error handling middlewares (must be last)
app.use(notFound)
app.use(errorHandler)


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})