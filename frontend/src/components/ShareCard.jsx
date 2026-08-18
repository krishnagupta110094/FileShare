import { useState, useRef } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'

const ShareCard = ({ result }) => {
  const [copied, setCopied] = useState(false)
  const linkRef = useRef()

  const shareLink = result?.shareLink || `${window.location.origin}/download/${result?.shareToken}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareLink)
      setCopied(true)
      toast.success('Link copied to clipboard!')
      setTimeout(() => setCopied(false), 3000)
    } catch {
      toast.error('Failed to copy link.')
    }
  }

  const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  return (
    <div className="glass-card p-6 space-y-5 animate-slide-up">
      {/* Success header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
          <Check className="w-5 h-5 text-green-400" />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg">File shared successfully! 🎉</h3>
          <p className="text-gray-400 text-sm">
            {result?.recipientCount > 0
              ? `${result.recipientCount} recipient${result.recipientCount > 1 ? 's' : ''} notified via email`
              : 'Share the link below'}
          </p>
        </div>
      </div>

      {/* File info */}
      <div className="bg-dark-300/60 rounded-xl p-4 flex items-center gap-3">
        <span className="text-3xl">🗜️</span>
        <div className="flex-1 min-w-0">
          <p className="text-white font-medium truncate">{result?.fileName}</p>
          <p className="text-primary-400 text-sm">{formatSize(result?.fileSize)}</p>
        </div>
        <span className="tag-pill text-xs whitespace-nowrap">
          Expires in 7 days
        </span>
      </div>

      {/* Share link */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase tracking-wider font-medium">Shareable Link</label>
        <div className="flex gap-2">
          <div className="flex-1 bg-dark-300 border border-primary-700/30 rounded-xl px-4 py-3 overflow-hidden">
            <p ref={linkRef} className="text-primary-300 text-sm truncate font-mono">{shareLink}</p>
          </div>
          <button
            onClick={handleCopy}
            className={`p-3 rounded-xl border transition-all duration-200 ${
              copied
                ? 'bg-green-500/20 border-green-500/40 text-green-400'
                : 'bg-primary-700/20 border-primary-600/30 text-primary-300 hover:bg-primary-700/40'
            }`}
            title="Copy link"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
          <a
            href={shareLink}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl border bg-primary-700/20 border-primary-600/30 text-primary-300 hover:bg-primary-700/40 transition-all duration-200"
            title="Open link"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default ShareCard
