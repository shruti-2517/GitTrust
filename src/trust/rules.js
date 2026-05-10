export const scoreDIDVerified = (c, did) => did.verified ? 35 : 0

export const scoreReturningContributor = (c) => c.isFirstTimeContributor ? 0 : 20

export const scoreSmallPR = (c) => (c.additions + c.deletions) < 200 ? 15 : 0

export const scoreLargePR = (c) => (c.additions + c.deletions) > 500 ? -20 : 0

export const scoreMassFileChange = (c) => c.filesChanged > 20 ? -25 : 0

export const scoreSuspiciousTitle = (c) => {
  const keywords = ['hack', 'temp', 'wip', 'fix fix', 'asdf', 'test test']
  const title = c.prTitle.toLowerCase()
  return keywords.some(k => title.includes(k)) ? -30 : 0
}

export const scoreAnomaly = (c) => {
  return (c.isFirstTimeContributor && (c.additions + c.deletions) > 1000) ? -50 : 0
}
