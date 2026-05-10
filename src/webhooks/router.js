import { extractContributor } from '../contributors/extractor.js'
import { verifyDID } from '../trust/didMapper.js'
import { scoreTrust } from '../trust/scorer.js'
import { postCommitStatus } from '../github/statusClient.js'
import { insertPREvent } from '../db/queries.js'

export async function routeEvent(payload) {
  try {
    const contributor = extractContributor(payload)

    let didResult = { verified: false, did: null }
    try {
      didResult = await verifyDID(contributor.username)
    } catch (err) {
      console.warn(`[GitTrust] DID verification failed for ${contributor.username}:`, err.message)
    }

    const trustResult = scoreTrust(contributor, didResult)

    await Promise.allSettled([
      postCommitStatus(contributor, trustResult).catch(err =>
        console.error(`[GitTrust] Failed to post GitHub status:`, err.message)
      ),

      Promise.resolve().then(() => {
        insertPREvent(contributor, didResult, trustResult)
      }).catch(err =>
        console.error(`[GitTrust] DB insertion silently failed:`, err.message)
      )
    ])

    console.log(`[GitTrust] ${contributor.username} — ${trustResult.label} (${trustResult.score})`)
  } catch (error) {
    console.error(`[GitTrust] Fatal error in webhook routing:`, error)
  }
}
