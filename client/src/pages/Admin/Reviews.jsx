import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import WhatsAppFloat from '../../components/layout/WhatsAppFloat'
import { reviews } from '../../data/sampleData'

const AdminReviews = () => (
  <div className="min-h-screen bg-background text-white">
    <Navbar />
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Review Management</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Review and approve customer testimonials.</h1>
        </div>
        <button className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">Add Review</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-white">{review.name}</p>
                <p className="text-sm text-slate-400">{review.role}</p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-2 text-sm font-semibold text-accent">{review.rating}★</span>
            </div>
            <p className="mt-4 text-slate-300">{review.message}</p>
            <div className="mt-6 flex gap-3">
              <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-accent">Edit</button>
              <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:border-rose-400">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
)

export default AdminReviews
