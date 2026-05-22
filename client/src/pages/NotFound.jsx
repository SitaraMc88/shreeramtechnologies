import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'

const NotFound = () => (
  <div className="min-h-screen bg-background text-white">
    <Navbar />
    <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center lg:px-8">
      <p className="text-sm uppercase tracking-[0.3em] text-accent">404</p>
      <h1 className="mt-4 text-5xl font-semibold">Page not found.</h1>
      <p className="mt-4 max-w-xl text-slate-400">The page you are looking for does not exist or may have been moved.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
        Back to Home
      </Link>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
)

export default NotFound
