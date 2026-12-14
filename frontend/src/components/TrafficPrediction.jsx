
import { useState } from 'react'
import {
  BrainCircuit,
  TrendingUp,
  MapPin,
  CarFront,
  CloudSun,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Gauge,
} from 'lucide-react'

function TrafficPrediction() {
  const [location, setLocation] = useState('')
  const [vehicleCount, setVehicleCount] = useState('')
  const [weather, setWeather] = useState('Clear')
  const [prediction, setPrediction] = useState(null)

  const handlePrediction = (event) => {
    event.preventDefault()

    if (!location.trim() || vehicleCount === '') {
      alert('Please enter all required details.')
      return
    }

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
      location: location.trim(),
      vehicleCount: count,
      trafficLevel,
      weather,
    })
  }

  const getTrafficStyle = (level) => {
    switch (level) {
      case 'Gridlock':
        return {
          color: 'text-red-700',
          background: 'bg-red-50',
          border: 'border-red-200',
          dot: 'bg-red-500',
          width: '100%',
          description: 'Severe congestion expected. Immediate attention required.',
        }
      case 'Heavy Traffic':
        return {
          color: 'text-orange-700',
          background: 'bg-orange-50',
          border: 'border-orange-200',
          dot: 'bg-orange-500',
          width: '80%',
          description: 'High traffic density. Consider alternative routes.',
        }
      case 'Moderate Traffic':
        return {
          color: 'text-yellow-700',
          background: 'bg-yellow-50',
          border: 'border-yellow-200',
          dot: 'bg-yellow-500',
          width: '55%',
          description: 'Moderate vehicle movement. Continue monitoring.',
        }
      default:
        return {
          color: 'text-green-700',
          background: 'bg-green-50',
          border: 'border-green-200',
          dot: 'bg-green-500',
          width: '25%',
          description: 'Traffic is expected to move smoothly.',
        }
    }
  }

  const trafficStyle = prediction
    ? getTrafficStyle(prediction.trafficLevel)
    : null

  return (
    <section className="overflow-hidden rounded-2xl border border-pale-sky-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-pale-sky-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pale-sky-100 text-pale-sky-700">
            <BrainCircuit size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-pale-sky-950">
              AI Traffic Prediction
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Traffic density forecasting and condition assessment
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-pale-sky-200 bg-pale-sky-50 px-3 py-1.5">
          <Activity size={14} className="text-pale-sky-700" />
          <span className="text-xs font-semibold text-pale-sky-800">
            Prediction Module
          </span>
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-2">

        {/* Input Form */}
        <div>
          <div className="mb-5">
            <h3 className="text-base font-bold text-pale-sky-950">
              Prediction Parameters
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Enter the current traffic conditions.
            </p>
          </div>

          <form onSubmit={handlePrediction} className="space-y-5">

            {/* Location */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <MapPin size={16} className="text-pale-sky-600" />
                Traffic Location
              </label>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Example: MG Road, Kochi"
                className="w-full rounded-xl border border-pale-sky-200 bg-pale-sky-50/50 px-4 py-3 text-sm text-pale-sky-950 outline-none transition placeholder:text-slate-400 focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
                required
              />
            </div>

            {/* Vehicle Count */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CarFront size={16} className="text-pale-sky-600" />
                Vehicle Count
              </label>

              <input
                type="number"
                min="0"
                step="1"
                value={vehicleCount}
                onChange={(e) => setVehicleCount(e.target.value)}
                placeholder="Enter number of vehicles"
                className="w-full rounded-xl border border-pale-sky-200 bg-pale-sky-50/50 px-4 py-3 text-sm text-pale-sky-950 outline-none transition placeholder:text-slate-400 focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
                required
              />
            </div>

            {/* Weather */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CloudSun size={16} className="text-pale-sky-600" />
                Weather Condition
              </label>

              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                className="w-full rounded-xl border border-pale-sky-200 bg-pale-sky-50/50 px-4 py-3 text-sm text-pale-sky-950 outline-none transition focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
              >
                <option>Clear</option>
                <option>Rainy</option>
                <option>Cloudy</option>
                <option>Foggy</option>
              </select>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-pale-sky-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-pale-sky-800"
            >
              <TrendingUp size={19} />
              Generate Traffic Prediction
            </button>
          </form>
        </div>

        {/* Result Panel */}
        <div className="flex flex-col rounded-2xl border border-pale-sky-200 bg-pale-sky-50/60 p-5">

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-pale-sky-700 shadow-sm">
              <Gauge size={21} />
            </div>

            <div>
              <h3 className="font-bold text-pale-sky-950">
                Prediction Results
              </h3>
              <p className="text-xs text-slate-500">
                Traffic condition assessment
              </p>
            </div>
          </div>

          {!prediction ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-pale-sky-300 bg-white px-5 py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pale-sky-100 text-pale-sky-600">
                <BrainCircuit size={27} />
              </div>

              <h4 className="font-semibold text-pale-sky-950">
                No Prediction Generated
              </h4>

              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                Enter traffic details and generate a prediction to view the assessment here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">

              <div className={`rounded-xl border p-4 ${trafficStyle.background} ${trafficStyle.border}`}>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {prediction.trafficLevel === 'Free Flow' ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <AlertTriangle size={15} />
                  )}
                  Predicted Traffic Condition
                </div>

                <div className={`mt-3 flex items-center gap-2 text-2xl font-bold ${trafficStyle.color}`}>
                  <span className={`h-3 w-3 rounded-full ${trafficStyle.dot}`} />
                  {prediction.trafficLevel}
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {trafficStyle.description}
                </p>
              </div>

              {/* Density Indicator */}
              <div className="rounded-xl border border-pale-sky-200 bg-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-pale-sky-950">
                    Traffic Density Indicator
                  </span>
                  <span className="text-xs font-bold text-pale-sky-700">
                    {prediction.trafficLevel}
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-pale-sky-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${trafficStyle.dot}`}
                    style={{ width: trafficStyle.width }}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-pale-sky-200 bg-white p-3">
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="mt-1 break-words text-sm font-semibold text-pale-sky-950">
                    {prediction.location}
                  </p>
                </div>

                <div className="rounded-xl border border-pale-sky-200 bg-white p-3">
                  <p className="text-xs text-slate-500">Vehicle Count</p>
                  <p className="mt-1 text-lg font-bold text-pale-sky-950">
                    {prediction.vehicleCount.toLocaleString('en-IN')}
                  </p>
                </div>

                <div className="col-span-2 rounded-xl border border-pale-sky-200 bg-white p-3">
                  <p className="text-xs text-slate-500">Weather Condition</p>
                  <p className="mt-1 text-sm font-semibold text-pale-sky-950">
                    {prediction.weather}
                  </p>
                </div>
              </div>
            </div>
          )}

          <p className="mt-4 border-t border-pale-sky-200 pt-3 text-xs leading-5 text-slate-400">
            Demo result based on predefined vehicle-count thresholds. Actual ML model integration is pending.
          </p>
        </div>
      </div>
    </section>
  )
}

export default TrafficPrediction
