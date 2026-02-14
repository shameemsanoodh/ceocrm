export function LoadingAnimation() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 opacity-20 animate-pulse" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-30 animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="absolute inset-4 rounded-full bg-gradient-to-r from-pink-600 to-red-600 opacity-40 animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
        <p className="text-white font-semibold">Loading Universe...</p>
      </div>
    </div>
  );
}
