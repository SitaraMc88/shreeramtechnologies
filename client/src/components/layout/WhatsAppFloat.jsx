import { FiMessageCircle } from 'react-icons/fi'
import { companyInfo } from '../../data/sampleData'

const WhatsAppFloat = () => (
  <a
    href={`https://wa.me/${companyInfo.whatsapp.replace(/\D/g, '')}?text=Hello%20SRIRAM%20TECHNOLOGIES%2C%20I%20would%20like%20to%20inquire%20about%20your%20security%20solutions.`}
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:scale-105"
  >
    <FiMessageCircle className="h-5 w-5" /> WhatsApp
  </a>
)

export default WhatsAppFloat
