import { useState } from 'react'
import { X, Plus, Mail } from 'lucide-react'

const EmailInput = ({ emails, onChange, label, placeholder, max = 10 }) => {
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const addEmail = () => {
    const email = inputValue.trim().toLowerCase()
    if (!email) return
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (emails.includes(email)) {
      setError('This email is already added.')
      return
    }
    if (emails.length >= max) {
      setError(`Maximum ${max} recipients allowed.`)
      return
    }
    onChange([...emails, email])
    setInputValue('')
    setError('')
  }

  const removeEmail = (emailToRemove) => {
    onChange(emails.filter((e) => e !== emailToRemove))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addEmail()
    }
    if (e.key === 'Backspace' && !inputValue && emails.length > 0) {
      removeEmail(emails[emails.length - 1])
    }
  }

  return (
    <div className="space-y-2">
      {label && (
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <Mail className="w-4 h-4 text-primary-400" />
          {label}
        </label>
      )}

      {/* Email pills + input wrapper */}
      <div
        className={`min-h-[52px] bg-dark-300/80 border rounded-xl px-3 py-2 flex flex-wrap gap-2 items-center
          transition-all duration-200 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/20
          ${error ? 'border-red-500/60' : 'border-primary-700/30'}
        `}
      >
        {/* Pills */}
        {emails.map((email) => (
          <span
            key={email}
            className="inline-flex items-center gap-1 bg-primary-700/30 border border-primary-600/40 text-primary-200 text-sm px-2.5 py-1 rounded-lg"
          >
            {email}
            <button
              type="button"
              onClick={() => removeEmail(email)}
              className="text-primary-400 hover:text-red-400 transition-colors ml-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}

        {/* Input */}
        <input
          type="email"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            setError('')
          }}
          onKeyDown={handleKeyDown}
          placeholder={emails.length === 0 ? placeholder : 'Add another...'}
          className="flex-1 min-w-[180px] bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none"
        />

        {/* Add button */}
        {inputValue && (
          <button
            type="button"
            onClick={addEmail}
            className="p-1 rounded-lg bg-primary-700/30 hover:bg-primary-600/40 text-primary-300 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Error */}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}

      {/* Hint */}
      <p className="text-gray-500 text-xs">
        Press <kbd className="bg-dark-100 border border-primary-700/30 rounded px-1 py-0.5 text-gray-400">Enter</kbd> or <kbd className="bg-dark-100 border border-primary-700/30 rounded px-1 py-0.5 text-gray-400">,</kbd> to add • {emails.length}/{max} recipients
      </p>
    </div>
  )
}

export default EmailInput
