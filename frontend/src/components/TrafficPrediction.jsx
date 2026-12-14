
import { useState } from 'react'
import { BrainCircuit, TrendingUp } from 'lucide-react'

function TrafficPrediction() {
  const [location, setLocation] = useState('')
  const [vehicleCount, setVehicleCount] = useState('')
  const [weather, setWeather] = useState('Clear')
  const [prediction, setPrediction] = useState(null)

  const handlePrediction = (event) => {
    event.preventDefault()

    if (!location || !vehicleCount) {
      alert('Please enter all required details.')
      return
    }

    // Temporary demo result.
    // Later, this will come from M3's ML prediction API.
    const count = Number(vehicleCount)

    let trafficLevel = 'Free Flow'

    if (count >= 500) {
      trafficLevel = 'Gridlock'
    } else if (count >= 300) {
      trafficLevel = 'Heavy Traffic'
    } else if (count >= 150) {
      trafficLevel = 'Moderate Traffic'
    }

    setPrediction({
      location,
      trafficLevel,
      weather,
    })
  }

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
          <BrainCircuit size={25} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            AI Traffic Prediction
          </h2>
          <p className="text-sm text-slate-500">
            Enter traffic details to view a demo prediction
          </p>
        </div>
      </div>

      <form onSubmit={handlePrediction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Traffic Location
          </label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Example: MG Road, Kochi"
            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Vehicle Count
          </label>

          <input
            type="number"
            min="0"
            value={vehicleCount}
            onChange={(e) => setVehicleCount(e.target.value)}
            placeholder="Enter number of vehicles"
            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Weather Condition
          </label>

          <select
            value={weather}
            onChange={(e) => setWeather(e.target.value)}
            className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Clear</option>
            <option>Rainy</option>
            <option>Cloudy</option>
            <option>Foggy</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
        >
          <TrendingUp size={19} />
          Generate Traffic Prediction
        </button>
      </form>

      {prediction && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">
          <h3 className="font-bold text-slate-800 mb-3">
            Demo Prediction Result
          </h3>

          <p className="text-sm text-slate-600">
            Location: {prediction.location}
          </p>

          <p className="text-sm text-slate-600 mt-2">
            Weather: {prediction.weather}
          </p>

          <p className="text-sm text-slate-600 mt-2">
            Predicted Traffic:
            <span className="font-bold text-blue-700 ml-2">
              {prediction.trafficLevel}
            </span>
          </p>

          <p className="text-xs text-slate-500 mt-3">
            This is a temporary demo result, not an actual ML prediction.
          </p>
        </div>
      )}
    </section>
  )
}

export default TrafficPrediction
