import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { categoryAPI, productAPI } from '../../services/apiService'

const AdminProducts = () => {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoryRes, productRes] = await Promise.all([categoryAPI.getAll(), productAPI.getAll()])
        setCategories(categoryRes.data || [])
        setProducts(productRes.data || [])
      } catch (error) {
        console.error('Unable to load admin products or categories', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = selectedCategory === 'all' || product.category?._id === selectedCategory || product.category === selectedCategory
      const queryMatch = product.name.toLowerCase().includes(query.toLowerCase()) || product.description?.toLowerCase().includes(query.toLowerCase())
      return categoryMatch && queryMatch
    })
  }, [products, query, selectedCategory])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await productAPI.delete(id)
      setProducts((current) => current.filter((product) => product._id !== id))
    } catch (error) {
      console.error('Failed to delete product', error)
    }
  }

  const getCategoryName = (product) => {
    if (!product.category) return 'Uncategorized'
    if (typeof product.category === 'string') return product.category
    return product.category.name || 'Uncategorized'
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Product Management</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Manage inventory, categories and specifications.</h1>
          </div>
          <button onClick={() => navigate('/admin/products/new')} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">Add Product</button>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <input
            className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent"
            placeholder="Search products"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select
            className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>{category.name}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {(loading ? Array.from({ length: 3 }) : filteredProducts).map((product, index) => (
            product ? (
              <div key={product._id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">{getCategoryName(product)}</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">{product.name}</h2>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-2 text-xs text-accent">{product.megapixel || 'N/A'}</span>
                </div>
                <p className="mb-6 text-sm text-slate-400">{product.description}</p>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => navigate(`/admin/products/${product._id}/edit`)} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-accent">Edit</button>
                  <button onClick={() => handleDelete(product._id)} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-rose-300 transition hover:border-rose-400">Delete</button>
                </div>
              </div>
            ) : (
              <div key={index} className="h-56 rounded-[2rem] border border-white/10 bg-slate-950/80 animate-pulse" />
            )
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default AdminProducts
