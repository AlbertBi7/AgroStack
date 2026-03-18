import { Drop, Bug, CursorClick } from '@phosphor-icons/react'

/**
 * Icon lookup – maps issue icon names to Phosphor React components.
 * Extend this map when adding new issue types.
 */
const ICON_MAP = {
  Drop: Drop,
  Bug: Bug,
}

/**
 * MapCanvas – Interactive aerial map with pulsing issue nodes.
 *
 * @param {Object[]} issues       - Array of farm issue objects (mock data).
 * @param {string|null} activeIssue - ID of the currently selected issue.
 * @param {Function} setActiveIssue - Setter to update the active issue.
 */
export default function MapCanvas({ issues, activeIssue, setActiveIssue }) {
  return (
    <section className="w-[60%] h-full relative p-6">
      <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white bg-gray-200">
        {/* ── Aerial Farm Image ── */}
        <img
          src="https://images.unsplash.com/photo-1592982537447-6f2a6a0c5c13?auto=format&fit=crop&w=2000&q=80"
          alt="Farm Aerial View"
          className="w-full h-full object-cover"
        />

        {/* ── Interactive Issue Nodes ── */}
        {issues.map((issue) => {
          const IconComponent = ICON_MAP[issue.icon]
          const isActive = activeIssue === issue.id

          return (
            <button
              key={issue.id}
              onClick={() => setActiveIssue(isActive ? null : issue.id)}
              className="absolute group z-10 hover:scale-110 transition-transform cursor-pointer focus:outline-none"
              style={{ top: `${issue.y}%`, left: `${issue.x}%` }}
              aria-label={`View details: ${issue.title}`}
            >
              <div
                className={`
                  relative w-10 h-10 ${issue.nodeColor} rounded-full border-4 shadow-lg
                  flex items-center justify-center
                  node-pulse ${issue.pulseClass}
                  ${issue.nodeTextColor}
                  ${isActive ? 'border-white ring-4 ring-white/50 scale-125' : 'border-white'}
                  transition-all duration-300
                `}
              >
                {IconComponent && <IconComponent size={18} weight="bold" />}

                {/* Hover tooltip */}
                <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white text-gray-900 text-sm font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {issue.tooltip}
                </div>
              </div>
            </button>
          )
        })}

        {/* ── Bottom Hint Overlay ── */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white px-6 py-3 rounded-full text-sm font-medium flex items-center gap-2 shadow-xl">
          <CursorClick size={18} weight="fill" />
          Click the flashing dots to see details
        </div>
      </div>
    </section>
  )
}
