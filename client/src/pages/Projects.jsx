import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
import { projects } from '../data/sampleData'

const Projects = () => (
  <div className="min-h-screen bg-background text-white">
    <Navbar />
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <section className="mb-12 rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
        <p className="text-sm uppercase tracking-[0.3em] text-accent">Projects</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Showcase of successful installations and secure system rollouts.</h1>
        <p className="mt-4 max-w-3xl text-slate-400">Explore before/after transformations, client outcomes, location details and managed deliverables for CCTV and networking projects.</p>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        {projects.map((project) => (
          <article key={project.id} className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-glow">
            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative h-96 overflow-hidden bg-black">
                <img src={project.after} alt={project.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </div>
              <div className="p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-accent">{project.type}</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{project.title}</h2>
                <p className="mt-4 text-slate-400">Location: {project.location}</p>
                <p className="mt-4 text-slate-300">{project.feedback}</p>
                <div className="mt-6 rounded-3xl border border-white/10 bg-[#081026] p-5">
                  <iframe
                    title={project.title}
                    src={project.video}
                    className="h-48 w-full rounded-3xl border border-white/10"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
)

export default Projects
