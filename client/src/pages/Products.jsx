import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import ProductCard from '../components/product/ProductCard'
import { categoryAPI, productAPI } from '../services/apiService'
import { categories as sampleCategories, products as sampleProducts } from '../data/sampleData'

const normalizeMode = (m) => {
  if (!m) return m
  const key = String(m).toLowerCase().replace(/colour/g, 'color').replace(/\s*\(.*\)/, '').trim()
  if (key.includes('ir') && key.includes('night')) return 'IR Night Vision'
  if (key.includes('audio')) return 'Full Color + Audio'
  if (key.includes('color')) return 'Full Color'
  return m
}

const normalizeCategoryId = (category) => category?._id || category?.id || category
const normalizeCategoryName = (category) => category?.name || category?.title || category

const Products = () => {
  const [categories, setCategories] = useState(sampleCategories)
  const [products, setProducts] = useState(sampleProducts)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSubCategory, setSelectedSubCategory] = useState('all')
  const [selectedCameraMode, setSelectedCameraMode] = useState('all')
  const [selectedMegapixel, setSelectedMegapixel] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [compare, setCompare] = useState([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoryRes, productRes] = await Promise.all([
          categoryAPI.getAll(),
          productAPI.getAll()
        ])
        if (categoryRes?.data?.length) setCategories(categoryRes.data)
        if (productRes?.data?.length) setProducts(productRes.data)
      } catch (error) {
        console.error('Unable to load products or categories', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const activeCategory = useMemo(
    () => categories.find((category) => normalizeCategoryId(category) === selectedCategory),
    [categories, selectedCategory]
  )

  const availableSubCategories = useMemo(
    () => activeCategory?.subCategories || [],
    [activeCategory]
  )

  const availableMegapixels = useMemo(() => {
    if (selectedSubCategory !== 'all') {
      const activeSub = availableSubCategories.find((sub) => sub.name === selectedSubCategory || sub.slug === selectedSubCategory)
      return activeSub?.megapixels || []
    }
    return Array.from(new Set(availableSubCategories.flatMap((sub) => sub.megapixels || [])))
  }, [availableSubCategories, selectedSubCategory])

  const availableModes = useMemo(() => {
    if (selectedSubCategory !== 'all') {
      const activeSub = availableSubCategories.find((sub) => sub.name === selectedSubCategory || sub.slug === selectedSubCategory)
      return (activeSub?.modes || []).map(normalizeMode)
    }
    return Array.from(new Set(availableSubCategories.flatMap((sub) => (sub.modes || []).map(normalizeMode))))
  }, [availableSubCategories, selectedSubCategory])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const productCategoryId = normalizeCategoryId(product.category)
      const categoryMatch = selectedCategory === 'all' || productCategoryId === selectedCategory
      const subCategoryMatch = selectedSubCategory === 'all' || product.subCategory === selectedSubCategory
      const megapixelMatch = selectedMegapixel === 'all' || product.megapixel === selectedMegapixel
      const cameraModeMatch = selectedCameraMode === 'all' || normalizeMode(product.cameraMode) === normalizeMode(selectedCameraMode)
      const searchMatch = [product.name, product.description, product.productType, product.cameraMode]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
      return categoryMatch && subCategoryMatch && megapixelMatch && cameraModeMatch && searchMatch
    })
  }, [products, selectedCategory, selectedSubCategory, selectedMegapixel, search])

  const toggleCompare = (product) => {
    setCompare((current) => {
      if (current.some((item) => item.id === product.id)) {
        return current.filter((item) => item.id !== product.id)
      }
      if (current.length >= 3) return current
      return [...current, product]
    })
  }

  const categoryOptions = categories.map((category) => ({
    id: normalizeCategoryId(category),
    label: normalizeCategoryName(category)
  }))

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <section className="mb-8 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Product Catalog</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Browse CCTV categories, models and megapixels.</h1>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(220px,_1fr)_minmax(220px,_1fr)]">
              <input
                className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-sm text-white outline-none transition focus:border-accent"
                placeholder="Search products, modes or features"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <select
                className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-sm text-white outline-none transition focus:border-accent"
                value={selectedCategory}
                onChange={(event) => {
                  setSelectedCategory(event.target.value)
                  setSelectedSubCategory('all')
                  setSelectedMegapixel('all')
                }}
              >
                <option value="all">All Categories</option>
                {categoryOptions.map((category) => (
                  <option key={category.id} value={category.id}>{category.label}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {selectedCategory !== 'all' && (
          <section className="mb-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm uppercase tracking-[0.3em] text-accent">Subcategories</span>
              <button
                type="button"
                className={`rounded-full border px-4 py-2 text-sm transition ${selectedSubCategory === 'all' ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-slate-300 hover:border-accent'}`}
                onClick={() => setSelectedSubCategory('all')}
              >
                All
              </button>
              {availableSubCategories.map((subcategory) => (
                <button
                  key={subcategory.slug || subcategory.name}
                  type="button"
                  className={`rounded-full border px-4 py-2 text-sm transition ${selectedSubCategory === subcategory.name ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-slate-300 hover:border-accent'}`}
                  onClick={() => {
                    setSelectedSubCategory(subcategory.name)
                    setSelectedMegapixel('all')
                  }}
                >
                  {subcategory.name}
                </button>
              ))}
            </div>
          </section>
        )}

        {selectedCategory !== 'all' && (
          <section className="mb-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Megapixel filters</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className={`rounded-full border px-4 py-2 text-sm transition ${selectedMegapixel === 'all' ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-slate-300 hover:border-accent'}`}
                onClick={() => setSelectedMegapixel('all')}
              >
                All
              </button>
              {availableMegapixels.map((megapixel) => (
                <button
                  key={megapixel}
                  type="button"
                  className={`rounded-full border px-4 py-2 text-sm transition ${selectedMegapixel === megapixel ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-slate-300 hover:border-accent'}`}
                  onClick={() => setSelectedMegapixel(megapixel)}
                >
                  {megapixel}
                </button>
              ))}
            </div>
          </section>
        )}

        {selectedCategory !== 'all' && availableModes.length > 0 && (
          <section className="mb-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Camera Modes</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className={`rounded-full border px-4 py-2 text-sm transition ${selectedCameraMode === 'all' ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-slate-300 hover:border-accent'}`}
                onClick={() => setSelectedCameraMode('all')}
              >
                All
              </button>
              {availableModes.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`rounded-full border px-4 py-2 text-sm transition ${selectedCameraMode === mode ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-slate-300 hover:border-accent'}`}
                  onClick={() => setSelectedCameraMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {(loading ? Array.from({ length: 6 }) : filteredProducts).map((product, index) => (
            product ? (
              <ProductCard
                key={product.id || product._id}
                product={product}
                isCompared={compare.some((item) => (item.id || item._id) === (product.id || product._id))}
                onCompare={() => toggleCompare({ ...product, id: product.id || product._id })}
              />
            ) : (
              <div key={index} className="h-96 rounded-[2rem] border border-white/10 bg-slate-950/80 animate-pulse" />
            )
          ))}
        </section>

        {compare.length > 0 && (
          <section className="mt-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Product Comparison</p>
                <h2 className="text-3xl font-semibold text-white">Compare selected models</h2>
              </div>
              <button
                type="button"
                className="rounded-full border border-white/10 bg-[#081026] px-5 py-3 text-sm text-white transition hover:border-accent"
                onClick={() => setCompare([])}
              >
                Clear all
              </button>
            </div>
            <div className="grid gap-6 overflow-x-auto md:grid-cols-2 xl:grid-cols-3">
              {compare.map((product) => (
                <div key={product.id || product._id} className="rounded-[1.5rem] border border-white/10 bg-slate-900 p-6">
                  <h3 className="text-xl font-semibold text-white">{product.name || product.title || 'Product'}</h3>
                  <p className="mt-2 text-sm text-slate-400">{product.description}</p>
                  <div className="mt-4 space-y-2 text-sm text-slate-300">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-slate-200">Category</span>
                      <span>{normalizeCategoryName(product.category)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-slate-200">Sub Category</span>
                      <span>{product.subCategory || 'Standard'}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-slate-200">Megapixel</span>
                      <span>{product.megapixel}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-slate-200">Mode</span>
                      <span>{product.cameraMode}</span>
                    </div>
                    {product.specs?.resolution && (
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium text-slate-200">Resolution</span>
                        <span>{product.specs.resolution}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default Products
