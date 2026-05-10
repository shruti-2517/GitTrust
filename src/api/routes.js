import { Router } from 'express'
import { getRecentEvents, getEventById, getContributors, getStats } from '../db/queries.js'

export const apiRouter = Router()

apiRouter.get('/events', (req, res) => {
  res.json(getRecentEvents())
})

apiRouter.get('/events/:id', (req, res) => {
  const event = getEventById(req.params.id)
  if (!event) return res.status(404).json({ error: 'Not found' })
  res.json(event)
})

apiRouter.get('/contributors', (req, res) => {
  res.json(getContributors())
})

apiRouter.get('/stats', (req, res) => {
  res.json(getStats())
})
