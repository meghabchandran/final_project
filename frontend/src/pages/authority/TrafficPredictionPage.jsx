
import TrafficPrediction from '../../components/TrafficPrediction'

function TrafficPredictionPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-pale-sky-950">
          Traffic Prediction
        </h1>
        <p className="text-sm text-pale-sky-500 mt-2">
          Generate traffic condition predictions.
        </p>
      </div>

      <TrafficPrediction />
    </div>
  )
}

export default TrafficPredictionPage
