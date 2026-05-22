import { useState } from 'react'
import { uploadToCloudinary } from '../../services/cloudinary'

const ImageUploadField = ({ label, value, onChange, multiple = false, required = false }) => {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(value || null)
  const [error, setError] = useState(null)

  const handleFileSelect = async (e) => {
    const files = e.target.files
    if (!files) return

    try {
      setUploading(true)
      setError(null)

      if (multiple) {
        const urls = []
        for (let file of files) {
          const result = await uploadToCloudinary(file)
          urls.push(result.url)
        }
        onChange(urls)
        setPreview(urls)
      } else {
        const result = await uploadToCloudinary(files[0])
        onChange(result.url)
        setPreview(result.url)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = (index) => {
    if (multiple && Array.isArray(preview)) {
      const updated = preview.filter((_, i) => i !== index)
      setPreview(updated)
      onChange(updated)
    } else {
      setPreview(null)
      onChange(null)
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">
        {label} {required && '*'}
      </label>

      <div className="flex gap-4 flex-wrap">
        {preview && (
          <div className="relative">
            {Array.isArray(preview) ? (
              preview.map((img, idx) => (
                <div key={idx} className="relative inline-block">
                  <img
                    src={img}
                    alt={`Preview ${idx}`}
                    className="h-32 w-32 rounded-2xl object-cover border border-white/10"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(idx)}
                    className="absolute top-1 right-1 bg-rose-500 rounded-full w-6 h-6 text-white text-xs flex items-center justify-center hover:bg-rose-600"
                  >
                    ×
                  </button>
                </div>
              ))
            ) : (
              <div className="relative inline-block">
                <img
                  src={preview}
                  alt="Preview"
                  className="h-32 w-32 rounded-2xl object-cover border border-white/10"
                />
                <button
                  type="button"
                  onClick={() => handleRemove(0)}
                  className="absolute top-1 right-1 bg-rose-500 rounded-full w-6 h-6 text-white text-xs flex items-center justify-center hover:bg-rose-600"
                >
                  ×
                </button>
              </div>
            )}
          </div>
        )}

        <label className="relative cursor-pointer">
          <div className="h-32 w-32 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 flex items-center justify-center hover:border-accent hover:bg-white/10 transition">
            <div className="text-center">
              <div className="text-2xl mb-1">{uploading ? '⏳' : '📸'}</div>
              <div className="text-xs text-slate-400">
                {uploading ? 'Uploading...' : 'Click to upload'}
              </div>
            </div>
          </div>
          <input
            type="file"
            multiple={multiple}
            accept="image/*"
            onChange={handleFileSelect}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {error && <p className="text-rose-400 text-sm mt-2">{error}</p>}
    </div>
  )
}

export default ImageUploadField
