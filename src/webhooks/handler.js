import { Webhooks } from '@octokit/webhooks'
import { routeEvent } from './router.js'

const webhooks = new Webhooks({ secret: process.env.WEBHOOK_SECRET })

export async function webhookHandler(req, res) {
  const signature = req.headers['x-hub-signature-256']
  const valid = await webhooks.verify(JSON.stringify(req.body), signature)
  if (!valid) return res.status(401).json({ error: 'Invalid signature' })

  const { action, pull_request, repository, sender } = req.body
  if (['opened', 'synchronize'].includes(action)) {
    await routeEvent({ action, pull_request, repository, sender })
    return res.status(200).json({ message: 'processed' })
  }
  return res.status(200).json({ message: 'event ignored' })
}
