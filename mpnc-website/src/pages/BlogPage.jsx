import { Calendar, ArrowRight } from 'lucide-react'
import { useToast } from '../context/ToastContext.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'

const articles = [
  {
    title: 'Nursing – A Career of Care and Compassion',
    preview: 'Discover why nursing remains one of the most respected and in-demand professions worldwide. From job security to personal fulfillment, learn how a career in nursing can transform your life while making a meaningful difference in the lives of others...',
    date: 'Jan 15, 2025',
    tag: 'Career Guide',
    featured: true,
    img: 'nursing-care-compassion',
  },
  {
    title: 'The Future of Nursing in India',
    preview: 'Exploring emerging trends, technology integration, and the growing demand for skilled nurses in India\'s evolving healthcare landscape.',
    date: 'Feb 02, 2025',
    tag: null,
    featured: false,
    img: 'healthcare-technology-future',
  },
]

export default function BlogPage() {
  const ref = useScrollReveal()
  const showToast = useToast()

  return (
    <section className="pt-28 pb-24 lg:pb-32 bg-gradient-to-b from-gray-50 to-white relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader label="Blog & Insights" title="Latest" highlight="Articles" description="Insights about nursing education, career guidance, and healthcare trends." />

        <div className="grid md:grid-cols-3 gap-8">
          {/* Featured */}
          <div className="md:col-span-2 scroll-reveal bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-400 hover:-translate-y-2 hover:shadow-xl">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img src={`https://picsum.photos/seed/${articles[0].img}/700/500.jpg`} alt={articles[0].title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-108" />
                <div className="absolute top-4 left-4"><span className="bg-teal-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">Featured</span></div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs text-gray-400 font-medium flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {articles[0].date}</span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-teal-600 font-semibold">{articles[0].tag}</span>
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-3 leading-tight">{articles[0].title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{articles[0].preview}</p>
                <button onClick={() => showToast('Full article coming soon!')} className="inline-flex items-center gap-2 text-teal-600 font-semibold text-sm group hover:text-teal-700 transition-colors">
                  Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Side Article */}
          <div className="scroll-reveal bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-400 hover:-translate-y-2 hover:shadow-xl flex flex-col">
            <div className="relative h-48 overflow-hidden">
              <img src={`https://picsum.photos/seed/${articles[1].img}/500/300.jpg`} alt={articles[1].title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-108" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs text-gray-400 font-medium flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {articles[1].date}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{articles[1].title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{articles[1].preview}</p>
              <button onClick={() => showToast('Full article coming soon!')} className="inline-flex items-center gap-2 text-teal-600 font-semibold text-sm group hover:text-teal-700 transition-colors">
                Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}