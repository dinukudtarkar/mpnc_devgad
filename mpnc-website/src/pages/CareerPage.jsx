import { HeartPulse, Syringe, Baby, School, Home, Globe, TrendingUp, Shield, IndianRupee } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'

const roles = [
  { icon: HeartPulse, title: 'Staff Nurse', sub: 'Hospitals & Clinics', bg: 'bg-red-100', ic: 'text-red-500' },
  { icon: Syringe, title: 'OT Nurse', sub: 'Surgical Units', bg: 'bg-blue-100', ic: 'text-blue-500' },
  { icon: Baby, title: 'Midwife', sub: 'Maternity Care', bg: 'bg-green-100', ic: 'text-green-500' },
  { icon: School, title: 'Nurse Educator', sub: 'Teaching & Training', bg: 'bg-purple-100', ic: 'text-purple-500' },
  { icon: Home, title: 'Home Nurse', sub: 'Home Healthcare', bg: 'bg-amber-100', ic: 'text-amber-500' },
  { icon: Globe, title: 'Abroad Jobs', sub: 'International Roles', bg: 'bg-teal-100', ic: 'text-teal-500' },
]

const stats = [
  { icon: TrendingUp, val: '25%+', label: 'Annual Job Growth in Nursing', bg: 'bg-teal-100', ic: 'text-teal-600' },
  { icon: Shield, val: '100%', label: 'Job Security in Healthcare', bg: 'bg-green-100', ic: 'text-green-600' },
  { icon: IndianRupee, val: '₹3-8L', label: 'Starting Annual Salary', bg: 'bg-blue-100', ic: 'text-blue-600' },
]

export default function CareerPage() {
  const ref = useScrollReveal()

  return (
    <section className="pt-28 pb-24 lg:pb-32 bg-gradient-to-b from-gray-50 to-white relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader label="Career Opportunities" title="Your Path to a" highlight="Rewarding Career" description="Nursing offers unmatched job security, growth potential, and the opportunity to make a real difference." />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mb-12">
          {roles.map((r) => (
            <div key={r.title} className="scroll-reveal bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center transition-all duration-400 hover:-translate-y-2 hover:shadow-lg">
              <div className={`w-14 h-14 mx-auto rounded-2xl ${r.bg} flex items-center justify-center mb-4`}>
                <r.icon className={`w-7 h-7 ${r.ic}`} />
              </div>
              <h4 className="text-sm font-bold text-gray-900 mb-1">{r.title}</h4>
              <p className="text-xs text-gray-400">{r.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="scroll-reveal bg-white rounded-2xl p-7 border border-gray-100 shadow-sm" style={{ borderLeft: '4px solid #0d9488' }}>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
                  <s.icon className={`w-6 h-6 ${s.ic}`} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-gray-900">{s.val}</div>
                  <div className="text-sm text-gray-500">{s.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}