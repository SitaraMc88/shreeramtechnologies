import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'

const sampleLeads = [
  { id: 'lead-1', name: 'Priya K.', phone: '+91 9876543210', product: 'WiFi PTZ Camera', date: '2026-05-18', status: 'New' },
  { id: 'lead-2', name: 'Ravi S.', phone: '+91 9123456789', product: 'Solar CCTV', date: '2026-05-14', status: 'Contacted' },
  { id: 'lead-3', name: 'Meena P.', phone: '+91 9988776655', product: 'IP Dome Camera', date: '2026-05-12', status: 'Follow-up' }
]

const AdminLeads = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Lead Management</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Track customer inquiries and convert leads.</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate('/admin/leads/new')} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">Add Lead</button>
            <button className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold transition hover:border-accent">Export Leads</button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-glow">
          <table className="min-w-full divide-y divide-white/10 text-left text-slate-300">
            <thead className="bg-[#081026] text-sm uppercase tracking-[0.25em] text-slate-400">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-[#020617]">
              {sampleLeads.map((lead) => (
                <tr key={lead.id} onClick={() => navigate(`/admin/leads/${lead.id}/edit`)} className="cursor-pointer transition hover:bg-white/5">
                  <td className="px-6 py-5 text-white">{lead.name}</td>
                  <td className="px-6 py-5">{lead.phone}</td>
                  <td className="px-6 py-5">{lead.product}</td>
                  <td className="px-6 py-5">{lead.date}</td>
                  <td className="px-6 py-5">
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">{lead.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default AdminLeads
