import {
  scoreDIDVerified,
  scoreReturningContributor,
  scoreSmallPR,
  scoreLargePR,
  scoreMassFileChange,
  scoreSuspiciousTitle,
  scoreAnomaly
} from './rules.js'

const weights = {
  didVerified: 2.0,
  returningContributor: 1.5,
  smallPR: 1.0,
  largePR: 1.0,
  massFileChange: 2.0,
  suspiciousTitle: 1.5,
  anomaly: 3.0
}

export function scoreTrust(contributor, didResult) {
  const breakdown = {
    didVerified: scoreDIDVerified(contributor, didResult),
    returningContributor: scoreReturningContributor(contributor),
    smallPR: scoreSmallPR(contributor),
    largePR: scoreLargePR(contributor),
    massFileChange: scoreMassFileChange(contributor),
    suspiciousTitle: scoreSuspiciousTitle(contributor),
    anomaly: scoreAnomaly(contributor)
  }

  // 1. Calculate raw score with weights applied
  const raw = Object.entries(breakdown)
    .reduce((sum, [key, value]) => sum + (value * weights[key]), 0)

  // 2. Sigmoid non-linear scaling: Math.round(100 / (1 + Math.exp(-raw / 20)))
  // This maps unbounded raw scores to a realistic 0-100 curve.
  const score = Math.round(100 / (1 + Math.exp(-raw / 20)))
  
  const label = score >= 70 ? 'High Trust' : score >= 40 ? 'Medium Trust' : 'Low Trust'

  // 3. Return a mathematically accurate, weighted breakdown for the UI
  const weightedBreakdown = {}
  for (const [key, val] of Object.entries(breakdown)) {
    weightedBreakdown[key] = val * weights[key]
  }

  return { score, label, breakdown: weightedBreakdown }
}
