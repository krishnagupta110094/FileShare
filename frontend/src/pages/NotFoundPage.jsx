import { Link } from 'react-router-dom'
import { ArrowLeft, Package } from 'lucide-react'

const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center space-y-6 animate-fade-in">
        <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary-400 to-primary-700">
          404
        </div>
        <div>
          <h2 className="text-white font-bold text-2xl">Page Not Found</h2>
          <p className="text-gray-400 mt-2">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
        <Link
          to="/"
          className="btn-primary inline-flex items-center gap-2 px-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
