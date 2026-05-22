import { useEffect, useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { companyInfo } from '../../data/sampleData'
import { settingsAPI } from '../../services/apiService'

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    companyName: companyInfo.name,
    phone: companyInfo.phone,
    whatsapp: companyInfo.whatsapp,
    address: companyInfo.address,
    seoTitle: 'SRIRAM TECHNOLOGIES | Reliable WiFi. Smart Security.',
    seoDescription: 'Enterprise-grade CCTV, networking, WiFi and smart security solutions for homes and businesses.',
    heroTitle: 'Fast WiFi & Smart Security Solutions',
    heroDescription: 'Professional WiFi, networking & CCTV installation for homes, offices, shops and commercial buildings.',
    statisticsTitle: 'Trusted by customers across the region',
    servicesSectionTitle: 'Solutions built for secure spaces',
    featuredProductsTitle: 'Cameras engineered for maximum coverage',
    projectsSectionTitle: 'Delivering secure networks across the region',
    reviewsSectionTitle: 'Customer Reviews',
    videosSectionTitle: 'Video Testimonials & Demos',
    customersCount: 1200,
    happyCustomersCount: 1100,
    completedProjectsCount: 75
  })
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await settingsAPI.get()
        if (response.data) {
          setSettings((prev) => ({ ...prev, ...response.data }))
        }
      } catch (error) {
        console.error('Failed to load settings', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSettings()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setSettings({ ...settings, [name]: name.includes('Count') ? Number(value) : value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await settingsAPI.update(settings)
      setMessage('Website settings updated successfully.')
    } catch (error) {
      console.error('Update failed', error)
      setMessage('Failed to update website settings. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Website Settings</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Manage homepage content, company profile and SEO.</h1>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Company Name</label>
              <input name="companyName" value={settings.companyName} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Phone Number</label>
              <input name="phone" value={settings.phone} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-slate-300">WhatsApp Number</label>
              <input name="whatsapp" value={settings.whatsapp} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Address</label>
              <input name="address" value={settings.address} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Hero Title</label>
              <input name="heroTitle" value={settings.heroTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Hero Subtitle</label>
              <input name="heroDescription" value={settings.heroDescription} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Statistics Section Title</label>
              <input name="statisticsTitle" value={settings.statisticsTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Services Section Title</label>
              <input name="servicesSectionTitle" value={settings.servicesSectionTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Products Section Title</label>
              <input name="featuredProductsTitle" value={settings.featuredProductsTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Projects Section Title</label>
              <input name="projectsSectionTitle" value={settings.projectsSectionTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Reviews Section Title</label>
              <input name="reviewsSectionTitle" value={settings.reviewsSectionTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Videos Section Title</label>
              <input name="videosSectionTitle" value={settings.videosSectionTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Customers Count</label>
              <input name="customersCount" type="number" value={settings.customersCount} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Happy Customers</label>
              <input name="happyCustomersCount" type="number" value={settings.happyCustomersCount} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-300">Completed Projects</label>
              <input name="completedProjectsCount" type="number" value={settings.completedProjectsCount} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-300">SEO Title</label>
            <input name="seoTitle" value={settings.seoTitle} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-300">SEO Description</label>
            <textarea name="seoDescription" value={settings.seoDescription} onChange={handleChange} className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" rows="4" />
          </div>
          {message && <p className="text-sm text-emerald-300">{message}</p>}
          <button disabled={loading} type="submit" className="inline-flex w-fit rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">
            {loading ? 'Loading...' : 'Save Settings'}
          </button>
        </form>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default AdminSettings
