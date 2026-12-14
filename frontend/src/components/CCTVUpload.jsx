
import { useState } from 'react'
import {
  Upload,
  Video,
  X,
  FileVideo,
  CheckCircle2,
  AlertCircle,
  ScanLine,
} from 'lucide-react'

function CCTVUpload() {
  const [video, setVideo] = useState(null)
  const [error, setError] = useState('')

  const handleVideoChange = (event) => {
    const selectedFile = event.target.files[0]

    if (!selectedFile) return

    if (!selectedFile.type.startsWith('video/')) {
      setError('Please select a valid video file.')
      setVideo(null)
      event.target.value = ''
      return
    }

    if (video?.url) {
      URL.revokeObjectURL(video.url)
    }

    setError('')
    setVideo({
      file: selectedFile,
      url: URL.createObjectURL(selectedFile),
    })
  }

  const removeVideo = () => {
    if (video?.url) {
      URL.revokeObjectURL(video.url)
    }

    setVideo(null)
    setError('')
  }

  const handleSubmit = () => {
    if (!video) return

    alert('Video selected. Backend integration will be added later.')
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-pale-sky-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-pale-sky-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pale-sky-100 text-pale-sky-700">
            <Video size={23} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-pale-sky-950">
              CCTV Video Analysis
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Upload traffic surveillance footage
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-pale-sky-200 bg-pale-sky-50 px-3 py-1.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          <span className="text-xs font-semibold text-pale-sky-800">
            Monitoring Module
          </span>
        </div>
      </div>

      <div className="p-6">

        {/* Upload Area */}
        {!video ? (
          <label className="group flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-pale-sky-300 bg-pale-sky-50/60 px-5 py-10 text-center transition hover:border-pale-sky-500 hover:bg-pale-sky-100/60">

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-pale-sky-600 shadow-sm transition group-hover:scale-105">
              <Upload size={30} />
            </div>

            <h3 className="text-base font-bold text-pale-sky-950">
              Upload CCTV Footage
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Click here to browse and select a traffic surveillance video
              from your computer.
            </p>

            <span className="mt-5 rounded-lg bg-pale-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-pale-sky-800">
              Browse Video
            </span>

            <p className="mt-4 text-xs text-slate-400">
              Supported formats depend on your browser's video support.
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

            {/* Selected File */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-pale-sky-200 bg-pale-sky-50 p-4">

              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-pale-sky-700">
                  <FileVideo size={23} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-pale-sky-950">
                    {video.file.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {(video.file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={removeVideo}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 hover:text-red-700"
                aria-label="Remove selected video"
              >
                <X size={20} />
              </button>
            </div>

            {/* Video Preview */}
            <div className="overflow-hidden rounded-xl border border-pale-sky-200 bg-pale-sky-950">
              <video
                src={video.url}
                controls
                className="max-h-96 w-full bg-black"
              />
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
              <CheckCircle2 size={18} />
              Video selected successfully.
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Submit */}
        <div className="mt-6">
          <button
            type="button"
            disabled={!video}
            onClick={handleSubmit}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-pale-sky-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-pale-sky-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <ScanLine size={19} />
            Submit for Traffic Analysis
          </button>

          <p className="mt-3 text-center text-xs text-slate-400">
            Video analysis backend integration will be added later.
          </p>
        </div>

      </div>
    </section>
  )
}

export default CCTVUpload
