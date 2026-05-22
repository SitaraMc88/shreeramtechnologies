import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { videoAPI } from '../../services/apiService'

const AdminVideoForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()
  const [loading, setLoading] = useState(!!id)

  useEffect(() => {
    const loadVideo = async () => {
      if (id) {
        try {
          const res = await videoAPI.getAll()
          const video = res.data.find((v) => v._id === id)
          if (video) reset(video)
        } catch (err) {
          console.error('Error loading video:', err)
        } finally {
          setLoading(false)
        }
      }
    }
    loadVideo()
  }, [id, reset])

  const onSubmit = async (data) => {
    try {
      if (id) {
        await videoAPI.update(id, data)
        alert('Video updated successfully')
      } else {
        await videoAPI.create(data)
        alert('Video created successfully')
      }
      navigate('/admin/videos')
    } catch (err) {
      alert('Error saving video: ' + err.message)
    }
  }

  if (loading) return <div className="min-h-screen bg-background text-white flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">{id ? 'Edit' : 'Add'} Video</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{id ? 'Update' : 'Create'} demonstration video.</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Video Title *</label>
            <input {...register('title', { required: true })} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="Solar CCTV Installation Demo" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Video URL *</label>
              <input {...register('url', { required: true })} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="https://www.youtube.com/embed/... or https://... .mp4" />
              <small className="text-slate-400 mt-2 block">Use a YouTube embed URL or an MP4 file URL.</small>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Video Category</label>
              <select {...register('type')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent">
                <option value="demo">Demo</option>
                <option value="installation">Installation</option>
                <option value="comparison">Comparison</option>
                <option value="review">Review</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Thumbnail URL</label>
              <input {...register('thumbnail')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="https://..." />
            </div>
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-[#081026] px-5 py-4">
              <input type="checkbox" {...register('featured')} id="featured" className="h-4 w-4 rounded border-white/20 bg-slate-900 text-accent focus:ring-accent" />
              <label htmlFor="featured" className="text-sm text-slate-300">Featured video</label>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-[#081026] p-6">
            <h3 className="text-sm font-semibold text-accent mb-3">Video Instructions</h3>
            <ol className="text-sm text-slate-300 space-y-2 list-decimal list-inside">
              <li>For YouTube, paste the embed URL (example: <code className="text-xs bg-black px-2 py-1">https://www.youtube.com/embed/videoID</code>).</li>
              <li>For MP4, paste a direct playable asset URL.</li>
              <li>Optionally provide a thumbnail URL to display a preview card.</li>
            </ol>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={isSubmitting} className="inline-flex rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">
              {isSubmitting ? 'Saving...' : id ? 'Update Video' : 'Create Video'}
            </button>
            <button type="button" onClick={() => navigate('/admin/videos')} className="inline-flex rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-accent">
              Cancel
            </button>
          </div>
        </form>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default AdminVideoForm
