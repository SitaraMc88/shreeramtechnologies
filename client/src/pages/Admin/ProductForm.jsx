import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import ImageUploadField from '../../components/uploads/ImageUploadField'
import { productAPI, categoryAPI } from '../../services/apiService'

const AdminProductForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { register, handleSubmit, reset, watch, setValue, formState: { isSubmitting } } = useForm()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [images, setImages] = useState([])
  const [mainImage, setMainImage] = useState(null)
  const [featuresRaw, setFeaturesRaw] = useState('')

  const selectedCategoryId = watch('category')
  const selectedSubCategory = watch('subCategory')

  useEffect(() => {
    const loadData = async () => {
      try {
        const catsRes = await categoryAPI.getAll()
        setCategories(catsRes.data || [])

        if (id) {
          const prodRes = await productAPI.getById(id)
          const product = prodRes.data
          reset({
            name: product.name,
            category: product.category?._id || product.category || '',
            subCategory: product.subCategory || '',
            megapixel: product.megapixel || '',
            productType: product.productType || '',
            cameraMode: product.cameraMode || '',
            model: product.model || '',
            description: product.description || '',
            demoVideoUrl: product.demoVideoUrl || '',
            brochureUrl: product.brochureUrl || '',
            specs: product.specs || {}
          })
          setFeaturesRaw((product.features || []).join(', '))
          setMainImage(product.image || null)
          setImages(product.gallery || [])
        }
      } catch (err) {
        console.error('Error loading data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [id, reset])

  const activeCategory = useMemo(
    () => categories.find((category) => category._id === selectedCategoryId),
    [categories, selectedCategoryId]
  )

  const subCategories = activeCategory?.subCategories || []

  useEffect(() => {
    if (selectedCategoryId) {
      setValue('subCategory', '')
    }
  }, [selectedCategoryId, setValue])

  const onSubmit = async (data) => {
    const submitData = {
      ...data,
      category: data.category,
      image: mainImage,
      gallery: images,
      features: featuresRaw.split(',').map((feature) => feature.trim()).filter(Boolean),
      specs: {
        resolution: data.specs?.resolution || '',
        storage: data.specs?.storage || '',
        nightVision: data.specs?.nightVision || '',
        audio: data.specs?.audio || '',
        power: data.specs?.power || '',
        viewingAngle: data.specs?.viewingAngle || '',
        warranty: data.specs?.warranty || ''
      }
    }

    try {
      if (id) {
        await productAPI.update(id, submitData)
        alert('Product updated successfully')
      } else {
        await productAPI.create(submitData)
        alert('Product created successfully')
      }
      navigate('/admin/products')
    } catch (err) {
      alert('Error saving product: ' + err.message)
    }
  }

  if (loading) return <div className="min-h-screen bg-background text-white flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">{id ? 'Edit' : 'Add'} Product</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{id ? 'Update' : 'Create'} camera product details.</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow space-y-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Product Name *</label>
              <input
                {...register('name', { required: true })}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="WiFi PTZ Camera"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Category *</label>
              <select
                {...register('category', { required: true })}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Subcategory</label>
              <select
                {...register('subCategory')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
              >
                <option value="">Select subcategory</option>
                {subCategories.map((sub) => (
                  <option key={sub.slug || sub.name} value={sub.name}>{sub.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Megapixel</label>
              <input
                {...register('megapixel')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="5MP"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Product Type</label>
              <input
                {...register('productType')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="PTZ, Bullet, Dome"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Camera Mode</label>
              <select
                {...register('cameraMode')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
              >
                <option value="">Select camera mode</option>
                <option value="IR Night Vision">IR Night Vision</option>
                <option value="Full Color">Full Color</option>
                <option value="Full Color + Audio">Full Color + Audio</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Product Model</label>
              <input
                {...register('model')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="Model number or variant"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Demo Video URL</label>
              <input
                {...register('demoVideoUrl')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="https://www.youtube.com/embed/..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea
              {...register('description')}
              className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
              placeholder="Product description"
              rows="4"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Main Product Image</label>
              <ImageUploadField label="Main Product Image" value={mainImage} onChange={setMainImage} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Product Gallery</label>
              <ImageUploadField label="Product Gallery (Multiple Images)" value={images} onChange={setImages} multiple />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Features</label>
            <input
              value={featuresRaw}
              onChange={(event) => setFeaturesRaw(event.target.value)}
              className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
              placeholder="IR Night Vision, Two-way Audio, Weatherproof"
            />
            <p className="mt-2 text-sm text-slate-400">Use commas to separate each feature.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Resolution</label>
              <input
                {...register('specs.resolution')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="2560 x 1944"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Storage</label>
              <input
                {...register('specs.storage')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="Micro SD, NVR, Cloud"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Night Vision</label>
              <input
                {...register('specs.nightVision')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="Up to 30m"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Audio</label>
              <input
                {...register('specs.audio')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="Built-in microphone / two-way audio"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Power Supply</label>
              <input
                {...register('specs.power')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="12V DC / PoE"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Viewing Angle</label>
              <input
                {...register('specs.viewingAngle')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="120°"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Warranty</label>
              <input
                {...register('specs.warranty')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="2 years"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Brochure URL</label>
              <input
                {...register('brochureUrl')}
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                placeholder="https://example.com/brochure.pdf"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <button type="submit" disabled={isSubmitting} className="inline-flex rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">
              {isSubmitting ? 'Saving...' : id ? 'Update Product' : 'Create Product'}
            </button>
            <button type="button" onClick={() => navigate('/admin/products')} className="inline-flex rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-accent">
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

export default AdminProductForm
