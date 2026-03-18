import { Drop, Bug, Play, ArrowRight } from '@phosphor-icons/react'

/**
 * Icon lookup – mirrors the icon map in MapCanvas.
 */
const ICON_MAP = {
  Drop: Drop,
  Bug: Bug,
}

/**
 * GuidePanel – Right-side conversational feedback panel.
 * Shows a summary, a "listen" button, and action cards for each issue.
 * The card matching `activeIssue` is visually highlighted.
 *
 * @param {Object[]} issues        - Array of farm issue objects.
 * @param {string|null} activeIssue - ID of the currently selected issue.
 * @param {Function} setActiveIssue - Setter to update the active issue.
 */
export default function GuidePanel({ issues, activeIssue, setActiveIssue }) {
  return (
    <section className="w-[40%] h-full bg-white border-l border-green-100 p-10 overflow-y-auto flex flex-col guide-scroll">
      <div className="max-w-md mx-auto w-full slide-up" style={{ animationDelay: '0.2s' }}>

        {/* ── Status Badge ── */}
        <p className="text-green-600 font-bold uppercase tracking-wider text-sm mb-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Analysis Complete
        </p>

        {/* ── Heading ── */}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
          Overall, your farm is healthy. <br />
          <span className="text-gray-400 font-medium">But two areas need you.</span>
        </h1>

        {/* ── Listen to Report Button ── */}
        <button className="w-full mb-10 bg-green-50 hover:bg-green-100 text-green-800 border border-green-200 py-4 px-6 rounded-2xl flex items-center gap-4 transition-colors group">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Play size={24} weight="fill" className="text-green-600" />
          </div>
          <div className="text-left flex-1">
            <p className="font-bold text-lg">Listen to Report</p>
            <p className="text-sm text-green-700/70">Read out loud in plain language</p>
          </div>
        </button>

        {/* ── Issue Action Cards ── */}
        <div className="space-y-6">
          {issues.map((issue) => {
            const IconComponent = ICON_MAP[issue.icon]
            const isActive = activeIssue === issue.id
            const c = issue.colors // color palette shortcut

            return (
              <div
                key={issue.id}
                onClick={() => setActiveIssue(isActive ? null : issue.id)}
                className={`
                  bg-white border-2 rounded-3xl p-6 shadow-sm
                  hover:shadow-lg transition-all cursor-pointer group relative overflow-hidden
                  ${isActive ? `${c.activeBorder} scale-[1.02] shadow-lg` : c.border}
                `}
              >
                {/* Left accent stripe */}
                <div className={`absolute top-0 left-0 w-2 h-full ${c.stripe}`} />

                <div className="flex items-start gap-4">
                  {/* Icon circle */}
                  <div className={`mt-1 w-12 h-12 ${c.bg} rounded-full flex items-center justify-center flex-shrink-0 ${c.text}`}>
                    {IconComponent && <IconComponent size={24} weight="bold" />}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{issue.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-4">
                      {issue.description}
                    </p>
                    <button className={`${c.accent} font-bold flex items-center gap-1 group-hover:gap-2 transition-all`}>
                      Show me exactly where <ArrowRight size={16} weight="bold" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
