import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import { services } from '../data/sampleData'
import { FiWifi, FiHardDrive, FiCamera, FiShield, FiHome, FiServer, FiLock, FiUserCheck, FiSun, FiTool } from 'react-icons/fi'

const iconMap = {
  FiWifi: FiWifi,
  FiHardDrive: FiHardDrive,
  FiCamera: FiCamera,
  FiShield: FiShield,
  FiHome: FiHome,
  FiServer: FiServer,
  FiLock: FiLock,
  FiUserCheck: FiUserCheck,
  FiSun: FiSun,
  FiTool: FiTool
}

const Services = () => (
  <div className="min-h-screen bg-background text-white">
    <Navbar />
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <section className="mb-12 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
        <p className="text-sm uppercase tracking-[0.3em] text-accent">Services</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Professional installation and support for every environment.</h1>
        <p className="mt-4 max-w-3xl text-slate-400">From signal planning to security automation, SRIRAM TECHNOLOGIES delivers complete CCTV, network, WiFi and smart surveillance experiences.</p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || FiShield
          return (
            <article key={service.title} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 transition hover:-translate-y-1 hover:border-accent/30">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-accent">
                <Icon className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-semibold text-white">{service.title}</h2>
              <p className="mt-4 text-slate-400">Secure installation, system configuration and 24/7 maintenance support for modern homes and businesses.</p>
            </article>
          )
        })}
      </section>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
)

export default Services
