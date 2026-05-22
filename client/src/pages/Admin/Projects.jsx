import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { projects } from '../../data/sampleData'

const AdminProjects = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Project Management</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Add and update customer installations.</h1>
          </div>
          <button onClick={() => navigate('/admin/projects/new')} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">Add Project</button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <div key={project.id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
              <img src={project.after} alt={project.title} className="mb-5 h-56 w-full rounded-[1.5rem] object-cover" />
              <p className="text-sm uppercase tracking-[0.3em] text-accent">{project.type}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{project.title}</h2>
              <p className="mt-3 text-sm text-slate-400">{project.location}</p>
              <div className="mt-6 flex gap-3">
                <button onClick={() => navigate(`/admin/projects/${project.id}/edit`)} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-accent">Edit</button>
                <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-rose-400">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default AdminProjects
