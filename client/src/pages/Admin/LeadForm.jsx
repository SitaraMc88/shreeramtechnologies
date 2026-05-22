import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { leadAPI } from '../../services/apiService'

const AdminLeadForm = () => {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { isSubmitting } } = useForm()
  const [loading, setLoading] = useState(false)

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      await leadAPI.create(data)
      alert('Lead created successfully')
      navigate('/admin/leads')
    } catch (err) {
      alert('Error creating lead: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Add Lead</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Record customer inquiry details.</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Name *</label>
              <input {...register('name', { required: true })} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Phone *</label>
              <input {...register('phone', { required: true })} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input {...register('email')} type="email" className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Product Interest</label>
              <input {...register('product')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" placeholder="e.g., WiFi PTZ Camera" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
            <select {...register('status')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent">
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Qualified">Qualified</option>
              <option value="Won">Won</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Notes</label>
            <textarea {...register('notes')} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent" rows="4" placeholder="Add notes about this inquiry" />
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={isSubmitting} className="inline-flex rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">
              {isSubmitting ? 'Creating...' : 'Create Lead'}
            </button>
            <button type="button" onClick={() => navigate('/admin/leads')} className="inline-flex rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-accent">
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

export default AdminLeadForm
