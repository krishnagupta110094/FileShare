const ProgressBar = ({ progress, label }) => {
  return (
    <div className="space-y-2">
      {/* Label + percent */}
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-400">{label || 'Uploading...'}</span>
        <span className="text-primary-300 font-semibold tabular-nums">{progress}%</span>
      </div>

      {/* Track */}
      <div className="h-2.5 bg-dark-300 rounded-full overflow-hidden border border-primary-700/20">
        {/* Fill */}
        <div
          className="h-full rounded-full transition-all duration-300 ease-out relative overflow-hidden"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #7c3aed, #a855f7, #c084fc)',
          }}
        >
          {/* Shimmer */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)',
              animation: 'shimmer 1.5s infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  )
}

export default ProgressBar
