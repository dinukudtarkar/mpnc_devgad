import { Link } from 'react-router-dom'
import { Award, Check, ArrowRight } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal.js'
import nurseImage from '../assets/nurse.jpg'; 

export default function AboutSection() {
  const ref = useScrollReveal()

  return (
    <>
      
      <section id="about" className="py-24 lg:py-32 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="scroll-reveal relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src={nurseImage} alt="College Campus" className="w-full h-[450px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-teal-800">Govt.</div>
                  <div className="text-sm text-gray-500 font-medium">Approved & Recognized</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-teal-200/60 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div className="scroll-reveal">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[50px] h-1 rounded" style={{ background: 'linear-gradient(90deg, #0d9488, #2dd4bf)' }} />
              <span className="text-teal-600 text-sm font-bold tracking-wider uppercase">About Us</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
              Shaping the Future of <span className="text-teal-600">Healthcare</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Mukundrav Phatak Nursing College, Devgad — managed by Sunita Shantaram Education Trust — is a premier institution dedicated to shaping the future of healthcare by nurturing skilled, compassionate, and confident nursing professionals.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Located in the serene coastal region of Devgad in Sindhudurg district, our campus provides an ideal environment for holistic learning. We combine rigorous academic training with hands-on clinical experience.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {['Indian Nursing Council Approved', 'Maharashtra Nursing Council Affiliated', 'Hospital Clinical Training', 'Experienced Teaching Staff'].map((t) => (
                <div key={t} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-teal-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-teal-600" />
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{t}</span>
                </div>
              ))}
            </div>
            <Link
              to="/why-us"
              className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ background: 'linear-gradient(135deg, #0d9488, #0f766e)', boxShadow: '0 4px 15px rgba(13,148,136,0.3)' }}
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
    </>
    
  )
}