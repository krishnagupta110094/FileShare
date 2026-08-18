import { useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Send, X, RefreshCw, Shield, Zap, Globe } from 'lucide-react'
import toast from 'react-hot-toast'
import DropZone from '../components/DropZone'
import EmailInput from '../components/EmailInput'
import ProgressBar from '../components/ProgressBar'
import ShareCard from '../components/ShareCard'
import { uploadFile, resetUpload, setUploadProgress } from '../features/fileSlice'

const HomePage = () => {
  const dispatch = useDispatch()
  const { uploading, uploadProgress, uploadSuccess, uploadError, uploadResult } = useSelector(
    (state) => state.file
  )

  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [recipientEmails, setRecipientEmails] = useState([])
  const [senderEmailError, setSenderEmailError] = useState('')

  const handleFileSelect = useCallback((selectedFile, error) => {
    if (error) {
      setFileError(error)
      setFile(null)
      toast.error(error)
    } else {
      setFile(selectedFile)
      setFileError('')
    }
  }, [])

  const validateSenderEmail = (email) => {
    if (!email) return 'Your email is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.'
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const emailErr = validateSenderEmail(senderEmail)
    if (emailErr) {
      setSenderEmailError(emailErr)
      return
    }
    if (!file) {
      toast.error('Please select a ZIP file to upload.')
      return
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('senderEmail', senderEmail)
    formData.append('recipientEmails', JSON.stringify(recipientEmails))

    const result = await dispatch(
      uploadFile({
        formData,
        onProgress: (pct) => dispatch(setUploadProgress(pct)),
      })
    )

    if (uploadFile.fulfilled.match(result)) {
      toast.success('File uploaded and shared! 🎉')
    } else {
      toast.error(result.payload || 'Upload failed.')
    }
  }

  const handleReset = () => {
    setFile(null)
    setFileError('')
    setSenderEmail('')
    setRecipientEmails([])
    setSenderEmailError('')
    dispatch(resetUpload())
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-12 space-y-4 animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-primary-700/10 border border-primary-600/20 rounded-full px-4 py-1.5 mb-4">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-primary-300 text-sm font-medium">Free • Fast • Secure</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
          Share ZIP files{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-300">
            instantly
          </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
          Upload your ZIP archive, get a shareable link, and notify recipients via email — all in seconds.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        {/* Left — upload form */}
        <div className="space-y-6">
          {uploadSuccess && uploadResult ? (
            /* Success state */
            <div className="space-y-4 animate-fade-in">
              <ShareCard result={uploadResult} />
              <button onClick={handleReset} className="btn-secondary w-full flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Share another file
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Drop Zone */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Select ZIP File
                </label>
                <DropZone
                  file={file}
                  onFileSelect={handleFileSelect}
                  disabled={uploading}
                />
                {fileError && (
                  <p className="text-red-400 text-sm flex items-center gap-1">
                    <X className="w-4 h-4" /> {fileError}
                  </p>
                )}
              </div>

              {/* Sender Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  Your Email
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value)
                    setSenderEmailError('')
                  }}
                  placeholder="you@example.com"
                  className={`input-field ${senderEmailError ? 'border-red-500/60' : ''}`}
                  disabled={uploading}
                />
                {senderEmailError && (
                  <p className="text-red-400 text-xs">{senderEmailError}</p>
                )}
              </div>

              {/* Recipient Emails */}
              <EmailInput
                emails={recipientEmails}
                onChange={setRecipientEmails}
                label="Notify Recipients (optional)"
                placeholder="recipient@example.com"
                max={10}
              />

              {/* Progress */}
              {uploading && (
                <div className="glass-card p-4">
                  <ProgressBar
                    progress={uploadProgress}
                    label={`Uploading ${file?.name || 'file'}...`}
                  />
                </div>
              )}

              {/* Error */}
              {uploadError && (
                <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm">
                  {uploadError}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={uploading || !file}
                className="btn-primary w-full flex items-center justify-center gap-2 text-base py-4"
              >
                {uploading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Uploading & Sending Emails...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Share File
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right — feature cards */}
        <div className="space-y-4 lg:pt-8">
          {[
            {
              icon: <Zap className="w-5 h-5" />,
              title: 'Lightning Fast',
              desc: 'Files are uploaded to a global CDN and available instantly via a unique link.',
            },
            {
              icon: <Shield className="w-5 h-5" />,
              title: 'Auto-Expiry',
              desc: 'Share links automatically expire after 7 days keeping your data safe.',
            },
            {
              icon: <Globe className="w-5 h-5" />,
              title: 'Email Notifications',
              desc: 'Recipients get a beautiful email with a direct download button.',
            },
          ].map((feat, i) => (
            <div key={i} className="glass-card p-5 flex gap-4 hover:border-primary-600/40 transition-all duration-300">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-primary-700/30 border border-primary-600/30 flex items-center justify-center text-primary-400">
                {feat.icon}
              </div>
              <div>
                <h3 className="text-white font-semibold">{feat.title}</h3>
                <p className="text-gray-400 text-sm mt-0.5">{feat.desc}</p>
              </div>
            </div>
          ))}

          {/* Stats */}
          <div className="glass-card p-5 grid grid-cols-2 gap-4 text-center">
            {[
              { val: '50MB', label: 'Max file size' },
              { val: '7 days', label: 'Link validity' },
              { val: '10', label: 'Max recipients' },
              { val: '∞', label: 'Files shared' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-300">
                  {stat.val}
                </p>
                <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
