import { useMemo, useState } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import { videos } from '../data/sampleData'

const DemoVideos = () => {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = useMemo(
    () => Array.from(new Set(videos.map((video) => video.type))),
    []
  )

  const filteredVideos = useMemo(
    () => videos.filter((video) => {
      const matchesCategory = selectedCategory === 'all' || video.type === selectedCategory
      const matchesSearch = video.title.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    }),
    [search, selectedCategory]
  )

  const renderVideoPlayer = (video) => {
    const isMP4 = video.url.match(/\.(mp4|webm|ogg)(\?|$)/i)
    const isYouTube = video.url.includes('youtube.com/embed') || video.url.includes('youtu.be')

    if (isMP4) {
      return (
        <video controls className="h-80 w-full rounded-[1.5rem] bg-black object-cover">
          <source src={video.url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )
    }

    if (isYouTube) {
      return (
        <iframe
          title={video.title}
          src={video.url}
          className="h-80 w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    }

    return (
      <div className="flex h-80 items-center justify-center rounded-[1.5rem] bg-slate-900 text-slate-400">
        Video preview unavailable
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <section className="mb-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Demo Videos</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Product demos, installation walkthroughs and security reviews.</h1>
          <p className="mt-4 max-w-3xl text-slate-400">Watch our featured camera demonstrations, night vision tests and live installation videos for trusted security systems.</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(240px,_1fr)_minmax(200px,_1fr)]">
            <input
              className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-sm text-white outline-none transition focus:border-accent"
              placeholder="Search videos"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select
              className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-3 text-sm text-white outline-none transition focus:border-accent"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          {filteredVideos.map((video) => (
            <article key={video.id} className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-glow">
              <div className="relative overflow-hidden bg-black">
                {renderVideoPlayer(video)}
                {video.featured && (
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs uppercase tracking-[0.3em] text-black">
                    Featured
                  </span>
                )}
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm uppercase tracking-[0.3em] text-accent">{video.type}</p>
                  {video.category && <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{video.category}</span>}
                </div>
                <h2 className="mt-3 text-2xl font-semibold text-white">{video.title}</h2>
                <p className="mt-4 text-slate-400">Explore how our cameras deliver clarity, remote monitoring, night vision, and secure installation packages.</p>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default DemoVideos
