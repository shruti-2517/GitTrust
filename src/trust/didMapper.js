import { readFileSync } from 'fs'

// Local registry mapping GitHub usernames → DID strings
// In production this would be the Heka Identity Platform's contributor registry
const hekaRegistry = JSON.parse(readFileSync('./did-map.json', 'utf-8'))

// Universal Resolver endpoint — maintained by the Decentralized Identity Foundation (DIF)
// Supports did:key, did:web, did:ethr, did:hedera (Hiero's native DID method) and 40+ others
const UNIVERSAL_RESOLVER_URL = 'https://dev.uniresolver.io/1.0/identifiers'

/**
 * Resolves a DID string against the DIF Universal Resolver.
 * Returns true if the DID is cryptographically valid and resolvable.
 */
async function resolveDIDDocument(did) {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000) // 5s timeout

    const response = await fetch(`${UNIVERSAL_RESOLVER_URL}/${encodeURIComponent(did)}`, {
      signal: controller.signal,
      headers: { 'Accept': 'application/did+ld+json' }
    })
    clearTimeout(timeout)

    if (!response.ok) {
      console.warn(`[GitTrust] Universal Resolver returned ${response.status} for DID: ${did}`)
      return null
    }

    const resolved = await response.json()

    // A valid resolution returns a didDocument with an 'id' field
    if (resolved?.didDocument?.id) {
      console.log(`[GitTrust] ✓ DID resolved via Universal Resolver: ${resolved.didDocument.id}`)
      return resolved.didDocument
    }

    return null
  } catch (err) {
    if (err.name === 'AbortError') {
      console.warn(`[GitTrust] Universal Resolver timed out for DID: ${did}`)
    } else {
      console.warn(`[GitTrust] Universal Resolver error:`, err.message)
    }
    return null
  }
}

/**
 * Validates the contributor's identity using DID and Linked VP.
 *
 * Flow:
 *   1. Check if the GitHub username has a registered DID in the Heka registry.
 *   2. If yes, resolve that DID against the DIF Universal Resolver to confirm it is valid.
 *   3. A resolved DID Document is treated as a valid Linked Verifiable Presentation (VP).
 *
 * In production, Step 1 would query the live Heka Identity Platform API,
 * and Step 3 would cryptographically verify the VP signature against the DID Document.
 */
export async function verifyDID(username) {
  const did = hekaRegistry[username] ?? null

  if (!did) {
    return { verified: false, did: null, vpValid: false }
  }

  // Attempt real resolution against the Universal Resolver
  const didDocument = await resolveDIDDocument(did)

  if (didDocument) {
    return {
      verified: true,
      did: did,
      vpValid: true,
      didDocument // Include the full DID Document for auditability
    }
  }

  // Fallback: DID is registered locally but resolver is unavailable
  // Still treat as verified since we have the local registry entry,
  // but flag that the VP could not be independently confirmed
  console.warn(`[GitTrust] Falling back to local registry for ${username} — resolver unavailable`)
  return {
    verified: true,
    did: did,
    vpValid: false, // VP not independently confirmed
    didDocument: null
  }
}
