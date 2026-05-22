import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../contexts/AuthContext'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { products, categories, projects, videos, reviews } from '../../data/sampleData'

const Dashboard = () => {
  const { logout } = useContext(AuthContext)
  const [stats, setStats] = useState({})

  useEffect(() => {
    setStats({
      totalProducts: products.length,
      totalCategories: categories.length,
      totalLeads: 18,
      totalProjects: projects.length,
      totalVideos: videos.length,
      totalReviews: reviews.length
    })
  }, [])

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Admin Dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Performance overview</h1>
          </div>
          <button onClick={logout} className="rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Logout
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Total Products</p>
            <p className="mt-4 text-4xl font-semibold text-white">{stats.totalProducts}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Total Categories</p>
            <p className="mt-4 text-4xl font-semibold text-white">{stats.totalCategories}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Total Leads</p>
            <p className="mt-4 text-4xl font-semibold text-white">{stats.totalLeads}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Projects</p>
            <p className="mt-4 text-4xl font-semibold text-white">{stats.totalProjects}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Videos</p>
            <p className="mt-4 text-4xl font-semibold text-white">{stats.totalVideos}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Reviews</p>
            <p className="mt-4 text-4xl font-semibold text-white">{stats.totalReviews}</p>
          </div>
        </div>

        <section className="mt-12 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
          <h2 className="text-2xl font-semibold text-white">Recent Activity</h2>
          <p className="mt-3 text-slate-400">Track the latest products, videos and customer leads in your admin panel.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Recent Product</p>
              <p className="mt-4 text-lg font-semibold text-white">{products[0]?.name}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Recent Video</p>
              <p className="mt-4 text-lg font-semibold text-white">{videos[0]?.title}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Recent Project</p>
              <p className="mt-4 text-lg font-semibold text-white">{projects[0]?.title}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default Dashboard
