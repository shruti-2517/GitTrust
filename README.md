# GitTrust

A GitHub App prototype for contributor identity verification using Decentralized Identifiers (DIDs) and Verifiable Presentations (VPs). Built to explore how self-sovereign identity concepts from the [Hiero Identity Ecosystem](https://hiero.org) can strengthen trust in open-source contribution workflows.

---

## Why This Exists

Open-source platforms today rely on email-based identity for contributor attribution. This creates real, exploitable problems:

- **Commit spoofing** — author metadata in Git is trivially forgeable
- **Identity fragmentation** — the same developer has no unified identity across GitHub, GitLab, npm, and other ecosystems
- **Agentic AI flooding** — autonomous agents can now impersonate human contributors and submit large volumes of low-quality or malicious code

Centralised verification solutions exist, but they compromise the decentralised nature of open source and create single points of failure. GitTrust takes a different approach.

---

## How It Works

GitTrust installs as a GitHub App on any repository. When a Pull Request is opened:

1. **Webhook received** — The Express.js backend intercepts the `pull_request` event.
2. **Contributor identity lookup** — The contributor's GitHub username is checked against the Heka Identity Platform registry to retrieve their registered DID.
3. **Real-time DID resolution** — That DID is resolved against the **[DIF Universal Resolver](https://dev.uniresolver.io)**, which supports `did:key`, `did:web`, `did:ethr`, and Hiero's native `did:hedera` method. A valid DID Document confirms the identity is cryptographically anchored.
4. **Trust scoring** — A weighted heuristic engine evaluates identity verification status, PR size, contributor history, and behavioural signals (including anomaly detection for AI-generated flooding) to produce a Trust Score from 0–100.
5. **GitHub Status Check** — The result is posted directly back to the PR commit as a formal GitHub status: `GitTrust / Contributor Identity (DID/VP)`.
6. **Dashboard** — A React dashboard provides real-time visibility into PR trust scores, verified VP counts, and contributor history.

---

## Trust Scoring Engine

The scoring engine (`src/trust/scorer.js`) uses a **weighted heuristic model** with **sigmoid normalisation** rather than simple linear addition.

```
score = round(100 / (1 + e^(-raw / 20)))
```

| Signal | Weight | Notes |
|---|---|---|
| DID/VP Verified | 2.0× | Core identity signal |
| Returning Contributor | 1.5× | Established history |
| Suspicious PR Title | 1.5× | Keyword heuristics |
| Mass File Change | 2.0× | High-risk surface area |
| Anomaly Detection | 3.0× | First-time contributor + >1000 lines → severe penalty |

The breakdown is returned to the frontend for full transparency — every score is explainable.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js |
| Identity | DIF Universal Resolver, `did:key` / `did:hedera` |
| GitHub Integration | `@octokit/webhooks`, `@octokit/rest` |
| Database | SQLite (`node:sqlite` — zero native dependencies) |
| Frontend | React, Vite, TanStack Query, Recharts, Tailwind CSS |

---

## Local Setup

**Backend**
```bash
# In project root
cp .env.example .env   # fill in WEBHOOK_SECRET and GITHUB_TOKEN
npm install
npm run dev            # starts on localhost:3000
```

**Frontend**
```bash
cd client
npm install
npm run dev            # starts on localhost:5173
```

**Connect to GitHub**
```bash
ngrok http 3000        # exposes localhost:3000 publicly
```
Register a GitHub App with the ngrok URL as the webhook endpoint (`/webhooks`). Grant `Pull requests: Read` and `Commit statuses: Read & Write` permissions. Install on a test repo and open a PR.

---

## Roadmap

- [ ] Replace local `did-map.json` registry with live Heka Identity Platform API
- [ ] Cryptographic VP signature verification against resolved DID Documents
- [ ] Contributor onboarding flow (GitHub OAuth → DID generation → VP issuance)
- [ ] Support for `did:hedera` as the primary production DID method
- [ ] GitHub Actions integration for CI/CD pipeline trust gating
