import { Link } from 'react-router-dom'
import { Package, Github, Zap } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-primary-700/20 bg-dark-300/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-700 to-primary-500 flex items-center justify-center shadow-lg shadow-primary-700/40 group-hover:shadow-primary-600/60 transition-shadow">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-lg leading-none">File</span>
              <span className="text-primary-400 font-bold text-lg leading-none">Share</span>
            </div>
          </Link>

          {/* Center badge */}
          <div className="hidden sm:flex items-center gap-1.5 bg-primary-700/10 border border-primary-600/20 rounded-full px-3 py-1">
            <Zap className="w-3.5 h-3.5 text-primary-400" />
            <span className="text-primary-300 text-xs font-medium">ZIP files up to 50MB</span>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-primary-300 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <Link
              to="/"
              className="hidden sm:block btn-secondary text-sm py-2 px-4"
            >
              Share a File
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
