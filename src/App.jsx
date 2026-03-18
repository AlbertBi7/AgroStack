import { useState } from 'react'
import Navbar from './components/Navbar'
import MapCanvas from './components/MapCanvas'
import GuidePanel from './components/GuidePanel'

// ─────────────────────────────────────────────
// Mock data representing detected farm issues.
// Each object drives both a map node and a guide-panel card.
// Ready to be replaced with real API data later.
// ─────────────────────────────────────────────
const MOCK_ISSUES = [
  {
    id: 'drought',
    title: 'Extremely Dry Soil',
    description:
      'The top-left sector is showing severe water stress. The plants here will start dying by tomorrow if not watered.',
    tooltip: 'Severe Drought',
    icon: 'Drop',            // key into ICON_MAP inside child components
    x: 25,                   // position on map (% from left)
    y: 35,                   // position on map (% from top)
    nodeColor: 'bg-red-500',
    nodeTextColor: 'text-white',
    pulseClass: 'node-pulse-red',
    colors: {
      border: 'border-red-100',
      activeBorder: 'border-red-400',
      bg: 'bg-red-100',
      text: 'text-red-600',
      accent: 'text-red-600',
      stripe: 'bg-red-500',
    },
  },
  {
    id: 'pest',
    title: 'Possible Pest Damage',
    description:
      'The leaves in the lower-right area have irregular spots. It might be insect damage.',
    tooltip: 'Check for pests',
    icon: 'Bug',
    x: 65,
    y: 60,
    nodeColor: 'bg-yellow-400',
    nodeTextColor: 'text-yellow-900',
    pulseClass: 'node-pulse-yellow',
    colors: {
      border: 'border-yellow-100',
      activeBorder: 'border-yellow-400',
      bg: 'bg-yellow-100',
      text: 'text-yellow-700',
      accent: 'text-yellow-700',
      stripe: 'bg-yellow-400',
    },
  },
]

/**
 * App – Root component for CropSight.
 * Owns the `activeIssue` state and passes mock data + setters
 * to the MapCanvas and GuidePanel children.
 */
export default function App() {
  const [activeIssue, setActiveIssue] = useState(null)

  return (
    <div className="bg-[#f4f7f5] text-gray-900 font-sans h-screen w-full overflow-hidden flex flex-col selection:bg-green-200">
      <Navbar />

      <main className="flex-1 flex overflow-hidden">
        <MapCanvas
          issues={MOCK_ISSUES}
          activeIssue={activeIssue}
          setActiveIssue={setActiveIssue}
        />
        <GuidePanel
          issues={MOCK_ISSUES}
          activeIssue={activeIssue}
          setActiveIssue={setActiveIssue}
        />
      </main>
    </div>
  )
}
