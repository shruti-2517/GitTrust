export function extractContributor({ pull_request, repository, sender }) {
  return {
    username: sender.login,
    prNumber: pull_request.number,
    prTitle: pull_request.title,
    repoOwner: repository.owner.login,
    repoName: repository.name,
    commitSha: pull_request.head.sha,
    filesChanged: pull_request.changed_files,
    additions: pull_request.additions,
    deletions: pull_request.deletions,
    isFirstTimeContributor: pull_request.author_association === 'FIRST_TIME_CONTRIBUTOR',
    createdAt: pull_request.created_at
  }
}
