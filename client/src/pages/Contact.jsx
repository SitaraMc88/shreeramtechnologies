import { useForm } from 'react-hook-form'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import { companyInfo } from '../data/sampleData'

const Contact = () => {
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = (data) => {
    alert('Thank you for contacting SRIRAM TECHNOLOGIES. We will connect with you shortly!')
    reset()
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <section className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Contact</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Talk to a security specialist today</h1>
              <p className="mt-4 text-slate-400">Fill out the form and our team will reach out to design your customized CCTV, WiFi, and smart security installation.</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
              <input className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" placeholder="Name" {...register('name', { required: true })} />
              <input className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" placeholder="Phone" {...register('phone', { required: true })} />
              <input className="rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" placeholder="Email" type="email" {...register('email', { required: true })} />
              <textarea className="min-h-[150px] rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent" placeholder="Project details" {...register('message')} />
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500">
                Submit inquiry
              </button>
            </form>
          </section>
          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Office</p>
              <h2 className="text-3xl font-semibold text-white">Visit our facility</h2>
              <p className="text-slate-400">SRIRAM TECHNOLOGIES is located in T. Arjapuram and offers consultation, design, and installation services across the region.</p>
            </div>
            <div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
              <p className="font-semibold uppercase tracking-[0.25em] text-accent">Address</p>
              <p className="text-slate-300">{companyInfo.address}</p>
              <p className="font-semibold uppercase tracking-[0.25em] text-accent">Phone</p>
              <a href={`tel:${companyInfo.phone}`} className="text-slate-300 transition hover:text-white">{companyInfo.phone}</a>
              <p className="font-semibold uppercase tracking-[0.25em] text-accent">WhatsApp</p>
              <a href={`https://wa.me/${companyInfo.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="text-slate-300 transition hover:text-white">
                {companyInfo.whatsapp}
              </a>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.0000000000005!2d78.00000000000001!3d17.0000000000000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb984d04b4c5e3%3A0x2c4c91cb03d104cf!2sT.%20Arjapuram!5e0!3m2!1sen!2sin!4v0000000000000"
                className="h-64 w-full rounded-3xl border border-white/10"
              />
            </div>
          </aside>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default Contact
