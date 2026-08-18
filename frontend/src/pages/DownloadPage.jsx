import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Download,
  FileArchive,
  Clock,
  User,
  AlertTriangle,
  ArrowLeft,
  RefreshCw,
  BarChart2,
} from 'lucide-react'
import { fetchFile, resetFetch } from '../features/fileSlice'

const DownloadPage = () => {
  const { token } = useParams()
  const dispatch = useDispatch()
  const { fetchLoading, fetchError, currentFile } = useSelector((state) => state.file)

  useEffect(() => {
    if (token) {
      dispatch(fetchFile(token))
    }
    return () => dispatch(resetFetch())
  }, [token, dispatch])

  const formatSize = (bytes) => {
    if (!bytes) return '—'
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const getDaysLeft = (expiresAt) => {
    if (!expiresAt) return 0
    const diff = new Date(expiresAt) - new Date()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }

  // Loading
  if (fetchLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-700/20 border border-primary-600/30 flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-primary-400 animate-spin" />
          </div>
          <p className="text-gray-400">Fetching your file...</p>
        </div>
      </div>
    )
  }

  // Error
  if (fetchError) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full glass-card p-8 text-center space-y-6 animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-red-900/30 border border-red-500/30 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <div>
            <h2 className="text-white font-bold text-2xl">File Not Found</h2>
            <p className="text-gray-400 mt-2 text-sm leading-relaxed">{fetchError}</p>
          </div>
          <Link to="/" className="btn-primary flex items-center justify-center gap-2 w-full">
            <ArrowLeft className="w-4 h-4" />
            Back to FileShare
          </Link>
        </div>
      </div>
    )
  }

  if (!currentFile) return null

  const daysLeft = getDaysLeft(currentFile.expiresAt)

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full space-y-6 animate-slide-up">

        {/* Back link */}
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary-300 text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to FileShare
        </Link>

        {/* Main card */}
        <div className="glass-card overflow-hidden">
          {/* Header gradient */}
          <div className="h-2 bg-gradient-to-r from-primary-700 via-primary-500 to-primary-400" />

          <div className="p-8 space-y-6">
            {/* File icon + name */}
            <div className="text-center space-y-3">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-primary-700/20 border border-primary-600/30 flex items-center justify-center">
                <FileArchive className="w-10 h-10 text-primary-400" />
              </div>
              <div>
                <h1 className="text-white font-bold text-xl leading-tight break-all">
                  {currentFile.originalName}
                </h1>
                <p className="text-primary-400 font-medium mt-1">
                  {formatSize(currentFile.size)}
                </p>
              </div>
            </div>

            {/* Meta info */}
            <div className="bg-dark-300/60 rounded-xl divide-y divide-primary-700/10">
              {[
                {
                  icon: <User className="w-4 h-4" />,
                  label: 'Shared by',
                  value: currentFile.senderEmail,
                },
                {
                  icon: <Clock className="w-4 h-4" />,
                  label: 'Uploaded',
                  value: formatDate(currentFile.uploadedAt),
                },
                {
                  icon: <Clock className="w-4 h-4" />,
                  label: 'Expires',
                  value: `${formatDate(currentFile.expiresAt)} (${daysLeft} day${daysLeft !== 1 ? 's' : ''} left)`,
                },
                {
                  icon: <BarChart2 className="w-4 h-4" />,
                  label: 'Downloads',
                  value: `${currentFile.downloadCount} time${currentFile.downloadCount !== 1 ? 's' : ''}`,
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  <span className="text-primary-500">{item.icon}</span>
                  <span className="text-gray-400 text-sm w-24 shrink-0">{item.label}</span>
                  <span className="text-white text-sm truncate">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Expiry warning */}
            {daysLeft <= 2 && daysLeft > 0 && (
              <div className="flex items-center gap-2 bg-yellow-900/20 border border-yellow-500/30 rounded-xl p-3">
                <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0" />
                <p className="text-yellow-300 text-sm">
                  This link expires in {daysLeft} day{daysLeft !== 1 ? 's' : ''}. Download it soon!
                </p>
              </div>
            )}

            {/* Download button */}
            <a
              href={currentFile.fileUrl}
              target="_blank"
              rel="noreferrer"
              download={currentFile.originalName}
              className="btn-primary flex items-center justify-center gap-2 w-full text-base py-4"
            >
              <Download className="w-5 h-5" />
              Download {currentFile.originalName}
            </a>
          </div>
        </div>

        {/* Powered by */}
        <p className="text-center text-gray-600 text-xs">
          Powered by{' '}
          <Link to="/" className="text-primary-500 hover:text-primary-400 transition-colors font-medium">
            FileShare
          </Link>{' '}
          — Fast. Secure. Simple.
        </p>
      </div>
    </div>
  )
}

export default DownloadPage
