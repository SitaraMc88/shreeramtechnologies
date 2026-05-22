import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { projectAPI } from '../../services/apiService'

const AdminProjectForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()
  const [loading, setLoading] = useState(!!id)

  useEffect(() => {
    const loadProject = async () => {
      if (id) {
        try {
          const res = await projectAPI.getAll()
          const project = res.data.find(p => p._id === id)
          if (project) reset(project)
        } catch (err) {
          console.error('Error loading project:', err)
        } finally {
          setLoading(false)
        }
      }
    }
    loadProject()
  }, [id, reset])

  const onSubmit = async (data) => {
    try {
      if (id) {
        await projectAPI.update(id, data)
        alert('Project updated successfully')
      } else {
        await projectAPI.create(data)
        alert('Project created successfully')
      }
      navigate('/admin/projects')
    } catch (err) {
      alert('Error saving project: ' + err.message)
    }
  }

  if (loading) return <div className="min-h-screen bg-background text-white flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">{id ? 'Edit' : 'Add'} Project</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{id ? 'Update' : 'Create'} installation project.</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Project Title *</label>
              <input {...register('title', { required: true })} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="Office Networking Upgrade" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Project Type *</label>
              <select {...register('type', { required: true })} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent">
                <option value="">Select type</option>
                <option value="WiFi Installation">WiFi Installation</option>
                <option value="CCTV Installation">CCTV Installation</option>
                <option value="Office Networking">Office Networking</option>
                <option value="Residential Security">Residential Security</option>
                <option value="Commercial Installation">Commercial Installation</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
            <input {...register('location')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="T. Arjapuram" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Before Image URL</label>
              <input {...register('beforeImage')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">After Image URL</label>
              <input {...register('afterImage')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="https://..." />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Video URL (YouTube embed link)</label>
            <input {...register('videoUrl')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="https://www.youtube.com/embed/..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Customer Feedback</label>
            <textarea {...register('feedback')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" rows="4" placeholder="What did the customer say about this project?" />
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={isSubmitting} className="inline-flex rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">
              {isSubmitting ? 'Saving...' : id ? 'Update Project' : 'Create Project'}
            </button>
            <button type="button" onClick={() => navigate('/admin/projects')} className="inline-flex rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-accent">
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

export default AdminProjectForm
