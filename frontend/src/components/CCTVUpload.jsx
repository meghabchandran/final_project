
import { useState } from 'react'
import { Upload, Video, X } from 'lucide-react'

function CCTVUpload() {
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')

  const handleVideoChange = (event) => {
    const selectedFile = event.target.files[0]

    if (!selectedFile) return

    if (!selectedFile.type.startsWith('video/')) {
      setError('Please select a valid video file.')
      setVideo(null)
      return
    }

    setError('')
    setVideo({
      file: selectedFile,
      url: URL.createObjectURL(selectedFile),
    })
  }

  const removeVideo = () => {
    if (video) {
      URL.revokeObjectURL(video.url)
    }

    setVideo(null)
    setError('')
  }

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-3 mb-5">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
          <Video size={24} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            CCTV Video Analysis
          </h2>
          <p className="text-sm text-slate-500">
            Upload traffic surveillance videos
          </p>
        </div>
      </div>

      {!video ? (
        <label className="border-2 border-dashed border-blue-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition">
          <Upload size={35} className="text-blue-600 mb-3" />

          <p className="font-semibold text-slate-700">
            Click to upload CCTV video
          </p>

          <p className="text-sm text-slate-400 mt-2">
            Select a video file from your computer
          </p>

          <input
            type="file"
            accept="video/*"
            onChange={handleVideoChange}
            className="hidden"
          />
        </label>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-slate-700">
              {video.file.name}
            </p>

            <button
              onClick={removeVideo}
              className="text-red-500 hover:text-red-700"
            >
              <X size={20} />
            </button>
          </div>

          <video
            src={video.url}
            controls
            className="w-full max-h-80 rounded-lg bg-black"
          />

          <p className="text-sm text-green-600">
            Video selected successfully.
          </p>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-500 mt-3">
          {error}
        </p>
      )}

      <button
        disabled={!video}
        className="mt-5 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:bg-slate-300 hover:bg-blue-700 transition"
        onClick={() => alert('Video selected. Backend integration will be added later.')}
      >
        Submit for Traffic Analysis
      </button>
    </section>
  )
}

export default CCTVUpload
