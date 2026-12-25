
import CCTVUpload from '../../components/CCTVUpload'

function CCTVPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-pale-sky-950">
          CCTV Monitoring
        </h1>
        <p className="text-sm text-pale-sky-500 mt-2">
          Upload CCTV footage for traffic analysis.
        </p>
      </div>

      <CCTVUpload />
    </div>
  )
}

export default CCTVPage
