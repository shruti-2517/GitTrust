export default function DIDVerifiedTag({ verified, did }) {
  if (verified) {
    return (
      <span className="flex items-center gap-1 text-green-700 text-sm" title="Heka VP Verified">
        <span>✓</span>
        <span className="font-mono text-xs text-green-600 bg-green-50 px-1.5 py-0.5 rounded border border-green-200">
          Valid VP: {did.slice(0, 20)}...
        </span>
      </span>
    )
  }
  return <span className="text-gray-400 text-sm">Unverified</span>
}
