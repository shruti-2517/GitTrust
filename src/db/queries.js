import { db } from './schema.js'

export function insertPREvent(contributor, didResult, trustResult) {
  const stmt = db.prepare(`
    INSERT INTO pr_events
      (username, repo, pr_number, pr_title, commit_sha, trust_score, trust_label, did_verified, did_string, score_breakdown)
    VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  stmt.run(
    contributor.username,
    `${contributor.repoOwner}/${contributor.repoName}`,
    contributor.prNumber,
    contributor.prTitle,
    contributor.commitSha,
    trustResult.score,
    trustResult.label,
    didResult.verified ? 1 : 0,
    didResult.did,
    JSON.stringify(trustResult.breakdown)
  )
}

export function getRecentEvents(limit = 50) {
  return db.prepare('SELECT * FROM pr_events ORDER BY created_at DESC LIMIT ?').all(limit)
}

export function getEventById(id) {
  return db.prepare('SELECT * FROM pr_events WHERE id = ?').get(id)
}

export function getContributors() {
  return db.prepare(`
    SELECT username,
      COUNT(*) as total_prs,
      AVG(trust_score) as avg_score,
      MAX(did_verified) as did_verified,
      MAX(created_at) as last_seen
    FROM pr_events
    GROUP BY username
    ORDER BY last_seen DESC
  `).all()
}

export function getStats() {
  return db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN trust_label = 'High Trust' THEN 1 ELSE 0 END) as highTrust,
      SUM(CASE WHEN trust_label = 'Medium Trust' THEN 1 ELSE 0 END) as mediumTrust,
      SUM(CASE WHEN trust_label = 'Low Trust' THEN 1 ELSE 0 END) as lowTrust,
      SUM(did_verified) as verifiedCount
    FROM pr_events
  `).get()
}
