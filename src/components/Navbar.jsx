import { Leaf, Translate, UploadSimple } from '@phosphor-icons/react'

/**
 * Navbar – Static top navigation bar for CropSight.
 * Displays branding, a language selector, and an upload button.
 */
export default function Navbar() {
  return (
    <nav className="h-20 px-8 flex justify-between items-center bg-white border-b border-green-100 flex-shrink-0 z-20">
      {/* ── Brand ── */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-green-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-green-600/20">
          <Leaf size={24} weight="bold" />
        </div>
        <span className="text-2xl font-bold tracking-tight text-green-900">
          CropSight
        </span>
      </div>

      {/* ── Actions ── */}
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-colors">
          <Translate size={18} weight="bold" />
          English
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white font-medium shadow-md transition-colors">
          <UploadSimple size={18} weight="bold" />
          Upload New Map
        </button>
      </div>
    </nav>
  )
}
