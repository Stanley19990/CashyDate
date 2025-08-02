export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white/70 text-lg">Loading your Sugar world...</p>
      </div>
    </div>
  )
}
