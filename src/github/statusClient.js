import { Octokit } from '@octokit/rest'

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN })

const stateMap = {
  'High Trust': 'success',
  'Medium Trust': 'pending',
  'Low Trust': 'failure'
}

export async function postCommitStatus(contributor, trustResult) {
  await octokit.repos.createCommitStatus({
    owner: contributor.repoOwner,
    repo: contributor.repoName,
    sha: contributor.commitSha,
    state: stateMap[trustResult.label],
    context: 'GitTrust / Contributor Identity (DID/VP)',
    description: `Score: ${trustResult.score}/100 — ${trustResult.label}`
  })
}
