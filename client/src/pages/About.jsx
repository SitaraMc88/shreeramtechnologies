import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import { companyInfo } from '../data/sampleData'

const About = () => (
  <div className="min-h-screen bg-background text-white">
    <Navbar />
    <main className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
        <p className="text-sm uppercase tracking-[0.3em] text-accent">About Us</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">SRIRAM TECHNOLOGIES builds the future of secure connectivity.</h1>
        <p className="mt-6 text-slate-300">We are a technology company in T. Arjapuram specializing in WiFi cameras, 4G cameras, solar CCTV, IP cameras, networking solutions, and smart security systems. Our team combines enterprise experience with turnkey execution to deliver dependable security installations.</p>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
            <h2 className="text-xl font-semibold text-white">Mission</h2>
            <p className="mt-4 text-slate-400">Provide secure, resilient, and connected environments that protect people and property.</p>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
            <h2 className="text-xl font-semibold text-white">Vision</h2>
            <p className="mt-4 text-slate-400">To be the trusted partner for modern surveillance and network infrastructure solutions.</p>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-[#081026] p-6">
            <h2 className="text-xl font-semibold text-white">Values</h2>
            <p className="mt-4 text-slate-400">Reliability, responsiveness, and premium service for every installation.</p>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Technology</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Luxury-grade systems with corporate performance.</h2>
          <p className="mt-4 text-slate-400">Our installations include premium cameras, access control, biometric systems, and high-capacity network architecture tailored to offices, shops, and homes.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#081026] p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Certified team</p>
              <p className="mt-3 text-slate-300">Experienced engineers and technicians for reliable deployment.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#081026] p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">24/7 monitoring</p>
              <p className="mt-3 text-slate-300">Integrated systems built for continuous oversight and alerts.</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Business</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Local presence, enterprise readiness.</h2>
          <p className="mt-4 text-slate-400">Serving T. Arjapuram and beyond with CCTV installation, office networking, WiFi installation, and smart security design.</p>
          <div className="mt-8 space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Headquarters</p>
              <p className="mt-2 text-slate-300">{companyInfo.address}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Reach us</p>
              <p className="mt-2 text-slate-300">Phone/WhatsApp: {companyInfo.phone}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
)

export default About
