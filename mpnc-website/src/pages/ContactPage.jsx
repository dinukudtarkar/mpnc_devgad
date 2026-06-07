import { useState } from 'react'
import { Phone, Download } from 'lucide-react'
import { useToast } from '../context/ToastContext.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'

export default function ContactPage() {
  const ref = useScrollReveal()
  const showToast = useToast()
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast('Thank you! Your enquiry has been submitted.')
    setForm({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <section className="pt-20 pb-24 lg:pb-32 relative overflow-hidden min-h-screen" ref={ref}>
      <div className="absolute inset-0">
        <img src="https://picsum.photos/seed/medical-team-group/1920/600.jpg" alt="CTA Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/95 to-teal-800/90" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative pt-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="scroll-reveal">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Begin Your Journey in{' '}
              <span className="bg-gradient-to-r from-teal-200 to-teal-200 bg-clip-text text-transparent">Nursing Today</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Admissions are now open for the GNM program. Take the first step towards a fulfilling career in healthcare.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+9186687540451"
                className="inline-flex items-center gap-3 bg-white text-teal-800 font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <Phone className="w-5 h-5" /> Call Us Now
              </a>
              {/* <button
                onClick={() => showToast('Brochure download link will be sent!')}
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/25 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
              >
                <Download className="w-5 h-5" /> Download Brochure
              </button> */}
            </div>
          </div>

          <div className="scroll-reveal">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 lg:p-10">
              <h3 className="text-xl font-bold text-white mb-6">Quick Enquiry</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-300/30 transition-all"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-300/30 transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-300/30 transition-all"
                  />
                </div>
                <select className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-white/40 text-sm focus:outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-300/30 transition-all appearance-none">
                  <option value="" className="text-gray-800">Select Course</option>
                  <option value="gnm" className="text-gray-800">G.N.M. (General Nursing & Midwifery)</option>
                </select>
                <textarea
                  placeholder="Your Message (Optional)"
                  rows="3"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-300/30 transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-teal-800 font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 text-sm"
                >
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}