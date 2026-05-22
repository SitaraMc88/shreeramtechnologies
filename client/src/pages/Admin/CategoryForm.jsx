import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { categoryAPI } from '../../services/apiService'

const slugify = (value) =>
  value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const AdminCategoryForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()
  const [loading, setLoading] = useState(!!id)
  const [subCategories, setSubCategories] = useState([
    { name: '', megapixels: '', modes: '', slug: '' }
  ])

  useEffect(() => {
    const loadCategory = async () => {
      if (!id) {
        setLoading(false)
        return
      }

      try {
        const res = await categoryAPI.getAll()
        const category = res.data.find((c) => c._id === id)
        if (category) {
          reset({ name: category.name, description: category.description || '' })
          setSubCategories(
            (category.subCategories || []).map((sub) => ({
              name: sub.name || '',
              megapixels: (sub.megapixels || []).join(', '),
              modes: (sub.modes || []).join(', '),
              slug: sub.slug || slugify(sub.name || '')
            }))
          )
        }
      } catch (err) {
        console.error('Error loading category:', err)
      } finally {
        setLoading(false)
      }
    }

    loadCategory()
  }, [id, reset])

  const updateSubCategory = (index, field, value) => {
    setSubCategories((current) =>
      current.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    )
  }

  const addSubCategory = () => {
    setSubCategories((current) => [...current, { name: '', megapixels: '', modes: '', slug: '' }])
  }

  const removeSubCategory = (index) => {
    setSubCategories((current) => current.filter((_, idx) => idx !== index))
  }

  const onSubmit = async (data) => {
    const payload = {
      name: data.name,
      description: data.description,
      slug: slugify(data.name),
      subCategories: subCategories
        .filter((sub) => sub.name.trim())
        .map((sub) => ({
          name: sub.name.trim(),
          slug: sub.slug || slugify(sub.name),
          megapixels: sub.megapixels.split(',').map((value) => value.trim()).filter(Boolean),
          modes: sub.modes.split(',').map((value) => value.trim()).filter(Boolean)
        }))
    }

    try {
      if (id) {
        await categoryAPI.update(id, payload)
        alert('Category updated successfully')
      } else {
        await categoryAPI.create(payload)
        alert('Category created successfully')
      }
      navigate('/admin/categories')
    } catch (err) {
      alert('Error saving category: ' + err.message)
    }
  }

  if (loading) return <div className="min-h-screen bg-background text-white flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">{id ? 'Edit' : 'Add'} Category</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{id ? 'Update' : 'Create'} product category.</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow space-y-8">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category Name *</label>
            <input
              {...register('name', { required: true })}
              className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
              placeholder="WiFi Cameras"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea
              {...register('description')}
              className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
              rows="4"
              placeholder="Category description for admin reference"
            />
          </div>

          <div className="rounded-[1.75rem] bg-[#081026] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Sub Category Groups</h3>
              <button type="button" onClick={addSubCategory} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-accent">
                Add Subcategory
              </button>
            </div>
            <div className="space-y-6">
              {subCategories.map((subCategory, index) => (
                <div key={index} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-sm font-semibold text-white">Subcategory {index + 1}</h4>
                    <button type="button" onClick={() => removeSubCategory(index)} className="text-sm text-rose-300 hover:text-rose-100">
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                      <input
                        value={subCategory.name}
                        onChange={(event) => updateSubCategory(index, 'name', event.target.value)}
                        className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                        placeholder="Bullet Cameras"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Megapixels</label>
                      <input
                        value={subCategory.megapixels}
                        onChange={(event) => updateSubCategory(index, 'megapixels', event.target.value)}
                        className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                        placeholder="2MP, 4MP, 5MP"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Modes</label>
                    <input
                      value={subCategory.modes}
                      onChange={(event) => updateSubCategory(index, 'modes', event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none focus:border-accent"
                      placeholder="Full Color, Day/Night, Darkfighter"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <button type="submit" disabled={isSubmitting} className="inline-flex rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">
              {isSubmitting ? 'Saving...' : id ? 'Update Category' : 'Create Category'}
            </button>
            <button type="button" onClick={() => navigate('/admin/categories')} className="inline-flex rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-accent">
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

export default AdminCategoryForm
