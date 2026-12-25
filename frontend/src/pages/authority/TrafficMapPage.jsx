
import TrafficMap from '../../components/TrafficMap'

function TrafficMapPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-pale-sky-950">
          Live Traffic Map
        </h1>
        <p className="text-sm text-pale-sky-500 mt-2">
          Monitor traffic conditions across different locations in Kochi.
        </p>
      </div>

      <div className="bg-white p-5 md:p-6 rounded-2xl border border-pale-sky-200 shadow-sm">
        <TrafficMap />
      </div>
    </div>
  )
}

export default TrafficMapPage
