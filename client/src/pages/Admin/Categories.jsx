import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { categoryAPI } from '../../services/apiService'

const AdminCategories = () => {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await categoryAPI.getAll()
        setCategories(res.data)
      } catch (error) {
        console.error('Failed to load categories', error)
      } finally {
        setLoading(false)
      }
    }
    loadCategories()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category and its subcategory settings?')) return
    try {
      await categoryAPI.delete(id)
      setCategories((current) => current.filter((category) => category._id !== id))
    } catch (error) {
      console.error('Could not delete category', error)
    }
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Category Management</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Manage camera categories and product groups.</h1>
          </div>
          <button onClick={() => navigate('/admin/categories/new')} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">Add Category</button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {(loading ? Array.from({ length: 3 }) : categories).map((category, index) => (
            category ? (
              <div key={category._id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Category</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">{category.name}</h2>
                <p className="mt-2 text-sm text-slate-400">{category.subCategories?.length || 0} subcategory groups</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => navigate(`/admin/categories/${category._id}/edit`)} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-accent">Edit</button>
                  <button onClick={() => handleDelete(category._id)} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-rose-300 transition hover:border-rose-400">Delete</button>
                </div>
              </div>
            ) : (
              <div key={index} className="h-48 rounded-[2rem] border border-white/10 bg-slate-950/80 animate-pulse" />
            )
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default AdminCategories
