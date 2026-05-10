import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { webhookHandler } from './webhooks/handler.js'
import { apiRouter } from './api/routes.js'
import { initDB } from './db/schema.js'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())
app.post('/webhooks', webhookHandler)
app.use('/api', apiRouter)
initDB()
app.listen(process.env.PORT || 3000, () => {
  console.log(`GitTrust running on port ${process.env.PORT || 3000}`)
})


