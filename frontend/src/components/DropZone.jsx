import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileArchive, AlertCircle } from 'lucide-react'

const MAX_SIZE = 50 * 1024 * 1024 // 50MB

const DropZone = ({ file, onFileSelect, disabled }) => {
  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles && rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0]
        const error = rejection.errors?.[0]
        if (error?.code === 'file-too-large') {
          onFileSelect(null, 'File is too large. Maximum size is 50MB.')
        } else if (error?.code === 'file-invalid-type') {
          onFileSelect(null, 'Only ZIP files are supported (.zip)')
        } else {
          onFileSelect(null, error?.message || 'Invalid file.')
        }
        return
      }
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0], null)
      }
    },
    [onFileSelect]
  )

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/zip': ['.zip'],
      'application/x-zip': ['.zip'],
      'application/x-zip-compressed': ['.zip'],
      'application/octet-stream': ['.zip'],
    },
    maxSize: MAX_SIZE,
    maxFiles: 1,
    disabled,
  })

  const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  return (
    <div
      {...getRootProps()}
      className={`
        relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer
        transition-all duration-300 group
        ${isDragActive && !isDragReject
          ? 'border-primary-500 bg-primary-700/10 scale-[1.01]'
          : isDragReject
          ? 'border-red-500 bg-red-900/10'
          : file
          ? 'border-primary-600/60 bg-primary-700/5'
          : 'border-primary-700/30 bg-dark-100/30 hover:border-primary-500/60 hover:bg-primary-700/5'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} />

      {/* Glow effect */}
      {isDragActive && !isDragReject && (
        <div className="absolute inset-0 rounded-2xl bg-primary-500/5 pointer-events-none" />
      )}

      {file ? (
        /* File selected state */
        <div className="flex flex-col items-center gap-4 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-primary-700/30 border border-primary-600/40 flex items-center justify-center">
            <FileArchive className="w-8 h-8 text-primary-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-lg truncate max-w-xs">{file.name}</p>
            <p className="text-primary-400 text-sm mt-1">{formatSize(file.size)}</p>
          </div>
          <span className="tag-pill text-xs">
            ✅ Ready to upload — click to change
          </span>
        </div>
      ) : isDragReject ? (
        /* Reject state */
        <div className="flex flex-col items-center gap-3">
          <AlertCircle className="w-12 h-12 text-red-400" />
          <p className="text-red-400 font-semibold">Only .zip files are allowed!</p>
        </div>
      ) : (
        /* Default / drag active state */
        <div className="flex flex-col items-center gap-4">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
              ${isDragActive
                ? 'bg-primary-500/30 border-2 border-primary-400/60 scale-110'
                : 'bg-primary-700/20 border border-primary-600/30 group-hover:bg-primary-700/30'
              }`}
          >
            {isDragActive ? (
              <Upload className="w-8 h-8 text-primary-300 animate-bounce" />
            ) : (
              <FileArchive className="w-8 h-8 text-primary-400" />
            )}
          </div>

          <div>
            {isDragActive ? (
              <p className="text-primary-300 font-bold text-lg">Drop it here!</p>
            ) : (
              <>
                <p className="text-white font-semibold text-lg">
                  Drag & drop your ZIP file
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  or <span className="text-primary-400 underline underline-offset-2">browse to select</span>
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="tag-pill">📦 ZIP only</span>
            <span className="tag-pill">⚡ Up to 50MB</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default DropZone
