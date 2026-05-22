import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import { categoryAPI, productAPI } from '../services/apiService'
import { categories as sampleCategories, products as sampleProducts } from '../data/sampleData'

const resolveCategoryName = (category) => category?.name || category?.title || category

const normalizeMode = (m) => {
  if (!m) return m
  const key = String(m).toLowerCase().replace(/colour/g, 'color').replace(/\s*\(.*\)/, '').trim()
  if (key.includes('ir') && key.includes('night')) return 'IR Night Vision'
  if (key.includes('audio')) return 'Full Color + Audio'
  if (key.includes('color')) return 'Full Color'
  return m
}

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [quote, setQuote] = useState({ name: '', email: '', phone: '', message: '' })
  const [quoteSent, setQuoteSent] = useState(false)
  const [categories, setCategories] = useState(sampleCategories)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const [categoryRes, productRes] = await Promise.all([
          categoryAPI.getAll(),
          productAPI.getById(id)
        ])
        if (categoryRes?.data?.length) setCategories(categoryRes.data)
        setProduct(productRes.data)
      } catch (error) {
        console.error('Unable to load product details', error)
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [id])

  useEffect(() => {
    const loadRelated = async () => {
      if (!product) return
      try {
        const categoryId = product.category?._id || product.category
        const res = await productAPI.getAll({ category: categoryId })
        setRelatedProducts(res.data.filter((item) => item._id !== product._id).slice(0, 3))
      } catch (error) {
        console.error('Unable to load related products', error)
      }
    }
    loadRelated()
  }, [product])

  const categoryTitle = useMemo(() => {
    if (!product) return ''
    return resolveCategoryName(product.category)
  }, [product])

  const handleQuoteChange = (event) => {
    const { name, value } = event.target
    setQuote((prev) => ({ ...prev, [name]: value }))
  }

  const handleQuoteSubmit = (event) => {
    event.preventDefault()
    if (!quote.name || !quote.phone || !quote.message) {
      alert('Please complete all required fields for a quote.')
      return
    }

    const message = `Hello SRIRAM TECHNOLOGIES, I would like a quote for the ${product.name}. My name is ${quote.name}, phone: ${quote.phone}, email: ${quote.email || 'N/A'}. Message: ${quote.message}`
    window.open(`https://wa.me/+919030781120?text=${encodeURIComponent(message)}`, '_blank')
    setQuoteSent(true)
    setQuote({ name: '', email: '', phone: '', message: '' })
  }

  const renderVideoPlayer = (url) => {
    if (!url) {
      return <div className="h-80 w-full rounded-[1.75rem] bg-slate-900 text-center leading-[20rem] text-slate-400">Video preview unavailable</div>
    }

    const isYouTube = url.includes('youtube.com/embed') || url.includes('youtu.be')
    const isMP4 = url.match(/\.(mp4|webm|ogg)(\?|$)/i)

    if (isMP4) {
      return (
        <video controls className="h-80 w-full rounded-[1.75rem] bg-black object-cover">
          <source src={url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )
    }

    if (isYouTube) {
      return (
        <iframe
          title={product?.name || 'Video'}
          src={url}
          className="h-80 w-full rounded-[1.75rem] border border-white/10"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    }

    return <div className="h-80 w-full rounded-[1.75rem] bg-slate-900 text-center leading-[20rem] text-slate-400">Video preview unavailable</div>
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-white">
        <Navbar />
        <main className="mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center px-6 py-24 text-center lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10">Loading product details...</div>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-white">
        <Navbar />
        <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center lg:px-8">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Product not found</p>
          <h1 className="mt-4 text-3xl font-semibold">Sorry, we couldn’t locate that camera.</h1>
          <button onClick={() => navigate('/products')} className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white">
            Browse products
          </button>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="space-y-8 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <div className="grid gap-4 sm:grid-cols-[1.5fr_0.5fr]">
              <button
                type="button"
                className="group overflow-hidden rounded-[2rem] bg-[#081026] p-6 transition hover:border-accent"
                onClick={() => {
                  setZoomOpen(true)
                  setSelectedImage(selectedImage || product.image)
                }}
              >
                <img
                  src={selectedImage || product.image}
                  alt={product.name}
                  className="h-96 w-full rounded-[1.75rem] object-cover transition duration-300 ease-in-out group-hover:scale-105"
                />
              </button>
              <div className="grid gap-4">
                {(product.gallery || [product.image]).map((image) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => {
                      setSelectedImage(image)
                      setZoomOpen(true)
                    }}
                    className="overflow-hidden rounded-[1.5rem] border border-white/10 transition hover:border-accent"
                  >
                    <img src={image} alt={product.name} className="h-28 w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">{categoryTitle}</p>
              <h1 className="text-4xl font-semibold text-white">{product.name}</h1>
              <p className="max-w-2xl text-slate-300">{product.description}</p>

              <div className="flex flex-wrap gap-3">
                {product.megapixel && <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">{product.megapixel}</span>}
                {product.productType && <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">{product.productType}</span>}
                {product.cameraMode && <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">{normalizeMode(product.cameraMode)}</span>}
              </div>
            </div>

            <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-[#081026] p-6">
              <h2 className="text-2xl font-semibold text-white">Product Specifications</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {product.specs?.resolution && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Resolution</p>
                    <p className="text-lg font-semibold text-white">{product.specs.resolution}</p>
                  </div>
                )}
                {product.specs?.storage && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Storage</p>
                    <p className="text-lg font-semibold text-white">{product.specs.storage}</p>
                  </div>
                )}
                {product.specs?.nightVision && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Night Vision</p>
                    <p className="text-lg font-semibold text-white">{product.specs.nightVision}</p>
                  </div>
                )}
                {product.specs?.audio && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Audio</p>
                    <p className="text-lg font-semibold text-white">{product.specs.audio}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-[#081026] p-6">
              <h2 className="text-2xl font-semibold text-white">Technical Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {product.specs?.power && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Power Supply</p>
                    <p className="text-lg font-semibold text-white">{product.specs.power}</p>
                  </div>
                )}
                {product.specs?.viewingAngle && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Viewing Angle</p>
                    <p className="text-lg font-semibold text-white">{product.specs.viewingAngle}</p>
                  </div>
                )}
                {product.specs?.motion && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Motion Detection</p>
                    <p className="text-lg font-semibold text-white">{product.specs.motion}</p>
                  </div>
                )}
                {product.specs?.warranty && (
                  <div className="space-y-2 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-accent">Warranty</p>
                    <p className="text-lg font-semibold text-white">{product.specs.warranty}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
              <h2 className="text-2xl font-semibold text-white">Features</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {(product.features || []).map((feature) => (
                  <div key={feature} className="rounded-3xl border border-white/10 bg-[#081026] p-4 text-sm text-slate-300">
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {product.demoVideoUrl && (
              <div className="space-y-4 rounded-[2rem] border border-white/10 bg-[#081026] p-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-semibold text-white">Demo Video</h2>
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-accent">Demo</span>
                </div>
                {renderVideoPlayer(product.demoVideoUrl)}
              </div>
            )}
          </section>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Quick Inquiry</p>
              <div className="rounded-[1.75rem] bg-white/5 p-6">
                <p className="text-sm text-slate-400">Send a WhatsApp inquiry with product details in one click.</p>
                <a
                  href={`https://wa.me/+919030781120?text=Hello%20SRIRAM%20TECHNOLOGIES%2C%20I%20am%20interested%20in%20the%20${encodeURIComponent(product.name)}%20(${encodeURIComponent(categoryTitle)}%2C%20${encodeURIComponent(product.megapixel)}%2C%20${encodeURIComponent(normalizeMode(product.cameraMode))})%20camera.`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  WhatsApp Inquiry
                </a>
              </div>
            </div>

            {product.brochureUrl && (
              <div className="rounded-[1.75rem] bg-[#081026] p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Brochure</p>
                <a
                  href={product.brochureUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent"
                >
                  Download Brochure
                </a>
              </div>
            )}

            <div className="rounded-[1.75rem] bg-[#081026] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Request Quote</p>
              <form className="mt-4 space-y-4" onSubmit={handleQuoteSubmit}>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Name *</label>
                  <input
                    name="name"
                    value={quote.name}
                    onChange={handleQuoteChange}
                    className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-white outline-none focus:border-accent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Phone *</label>
                  <input
                    name="phone"
                    value={quote.phone}
                    onChange={handleQuoteChange}
                    className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-white outline-none focus:border-accent"
                    placeholder="+91 90000 00000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input
                    name="email"
                    value={quote.email}
                    onChange={handleQuoteChange}
                    className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-white outline-none focus:border-accent"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={quote.message}
                    onChange={handleQuoteChange}
                    className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-white outline-none focus:border-accent"
                    rows={4}
                    placeholder="Tell us what you need"
                  />
                </div>
                <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
                  Send Quote Request
                </button>
                {quoteSent && <p className="text-sm text-emerald-300">Quote request sent over WhatsApp.</p>}
              </form>
            </div>
          </aside>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-12 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-accent">Related Products</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">More cameras from this category</h2>
              </div>
              <Link to="/products" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:border-accent">
                Browse all products
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#081026] p-5 transition hover:-translate-y-1 hover:border-accent"
                >
                  <img src={item.image} alt={item.name} className="h-56 w-full rounded-[1.5rem] object-cover" />
                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-accent">{categoryTitle}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{item.name}</h3>
                    <p className="mt-2 text-sm text-slate-400">{item.megapixel} • {item.cameraMode}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {zoomOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-6">
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              className="absolute right-6 top-6 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
            >
              Close
            </button>
            <img src={selectedImage || product.image} alt="Zoomed" className="max-h-[90vh] max-w-full rounded-[2rem] object-contain shadow-2xl" />
          </div>
        )}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default ProductDetail
