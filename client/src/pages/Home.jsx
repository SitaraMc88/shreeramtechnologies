import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiShield, FiSmartphone } from 'react-icons/fi'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import ProductCard from '../components/product/ProductCard'
import { companyInfo, products } from '../data/sampleData'
import { projectAPI, reviewAPI, videoAPI, settingsAPI } from '../services/apiService'
import { useEffect, useState } from 'react'

const serviceList = [
  'WiFi Installation',
  'Networking Solutions',
  'CCTV Installation',
  'Smart Security Systems',
  'Home Security',
  'Office Networking',
  'Access Control',
  'Biometric Systems',
  'Solar CCTV',
  'Maintenance & Support'
]

const Home = () => {
  const [settings, setSettings] = useState(null)
  const [reviews, setReviews] = useState([])
  const [videos, setVideos] = useState([])
  const [projectCount, setProjectCount] = useState(0)
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [settingsRes, reviewsRes, videosRes, projectsRes] = await Promise.all([
          settingsAPI.get(),
          reviewAPI.getAll(),
          videoAPI.getAll(),
          projectAPI.getAll()
        ])
        setSettings(settingsRes.data)
        setReviews(reviewsRes.data || [])
        setVideos(videosRes.data || [])
        setProjects(projectsRes.data || [])
        setProjectCount(projectsRes.data?.length ?? 0)
      } catch (error) {
        console.error('Failed to load home data', error)
      }
    }
    fetchHomeData()
  }, [])

  const heroTitle = 'Fast WiFi & Smart Security Solutions'
  const heroDescription = 'Professional WiFi, networking & CCTV installation for homes, offices, shops and commercial buildings.'
  const statisticsTitle = settings?.statisticsTitle ?? 'Trusted by customers across the region'
  const servicesTitle = settings?.servicesSectionTitle ?? 'Solutions built for secure spaces'
  const featuredProductsTitle = settings?.featuredProductsTitle ?? 'Cameras engineered for maximum coverage'
  const projectsTitle = settings?.projectsSectionTitle ?? 'Delivering secure networks across the region'
  const reviewsTitle = settings?.reviewsSectionTitle ?? 'Customer Reviews'
  const videosTitle = settings?.videosSectionTitle ?? 'Video Testimonials & Demos'

  const customersCount = settings?.customersCount ?? 1200
  const happyCustomersCount = settings?.happyCustomersCount ?? 1100
  const completedProjectsCount = settings?.completedProjectsCount ?? projectCount

  return (
    <div className="relative overflow-hidden">
      <Navbar />
      <main className="relative">
        <section className="relative overflow-hidden px-6 py-20 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(37,211,102,0.12),_transparent_25%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-6 text-white">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/5 px-4 py-2 text-sm text-accent backdrop-blur">
              <FiShield /> Trusted WiFi and CCTV solutions
            </motion.div>
            <motion.h1 initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
              {heroTitle}
            </motion.h1>
            <motion.p initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="max-w-xl text-slate-300 sm:text-lg">
              {heroDescription}
            </motion.p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
                Get Free Quote
              </Link>
              <a href={`https://wa.me/${companyInfo.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent">
                WhatsApp Now
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Installation Areas</p>
                <p className="mt-3 text-lg font-semibold">Home, Office, Retail, Factory, Campus</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Support</p>
                <p className="mt-3 text-lg font-semibold">24/7 warranty and maintenance backed by experts.</p>
              </div>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-glow">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-whatsapp/10" />
            <div className="relative rounded-[1.75rem] border border-white/5 bg-[#0b1528] p-8 shadow-xl">
              <div className="mb-6 space-y-2 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Smart Surveillance</p>
                <h2 className="text-3xl font-semibold">Cyber security control dashboard</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {['Network Health', 'Live Video', 'Access Logs', 'Device Sync'].map((item) => (
                  <div key={item} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
                <span className="rounded-full bg-white/5 px-3 py-2">WiFi Cameras</span>
                <span className="rounded-full bg-white/5 px-3 py-2">Smart Security</span>
                <span className="rounded-full bg-white/5 px-3 py-2">Cloud-ready</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">{statisticsTitle}</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{statisticsTitle}</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 text-center">
              <p className="text-3xl font-semibold text-white">{customersCount}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-accent">Customers</p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 text-center">
              <p className="text-3xl font-semibold text-white">{happyCustomersCount}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-accent">Happy Customers</p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 text-center">
              <p className="text-3xl font-semibold text-white">{completedProjectsCount}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-accent">Completed Projects</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Services</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">{servicesTitle}</h2>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {serviceList.map((service) => (
              <div key={service} className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 transition hover:-translate-y-1 hover:border-accent/30 hover:bg-slate-900/90">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-600/10 text-accent">
                  <FiShield className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-white">{service}</h3>
                <p className="mt-3 text-sm text-slate-400">Premium managed service with project planning, installation and support.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Featured Products</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{featuredProductsTitle}</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Completed Projects</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">{projectsTitle}</h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <img src={project.before} alt={`${project.title} before`} className="h-48 w-full rounded-[1.5rem] object-cover" />
                  <img src={project.after} alt={`${project.title} after`} className="h-48 w-full rounded-[1.5rem] object-cover" />
                </div>
                <div className="mt-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-accent">{project.type}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm text-slate-400">{project.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">{reviewsTitle}</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{reviewsTitle}</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <article key={review._id || review.id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
                <p className="text-slate-300">"{review.message || review.review}"</p>
                <div className="mt-5">
                  <p className="text-lg font-semibold text-white">{review.name}</p>
                  <p className="text-sm text-slate-400">{review.role || review.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">{videosTitle}</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{videosTitle}</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {videos.slice(0, 3).map((video) => (
              <article key={video._id || video.id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 overflow-hidden">
                <div className="aspect-video bg-black">
                  {video.url ? (
                    <iframe
                      src={video.url}
                      title={video.title || 'Video Demo'}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">No preview available</div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white">{video.title || 'Video Demo'}</h3>
                  <p className="mt-2 text-sm text-slate-400">{video.description || 'Latest project demo or product video.'}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
)

}

export default Home
