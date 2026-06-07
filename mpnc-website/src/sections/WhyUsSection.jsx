import { Link } from 'react-router-dom'
import {
  GraduationCap, FlaskConical, Hospital, UserCheck,
  ShieldCheck, Trees, Building2, Briefcase, BadgeCheck,
  Users, Trophy, MessageCircle, ArrowRight
} from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal.js'
import nurseImage2 from '../assets/nurse2.jpg';

const features = [
  { icon: GraduationCap, title: 'Qualified & Experienced Faculty', desc: 'Highly qualified nursing educators with years of clinical and teaching expertise.', color: 'from-teal-100 to-teal-50', iconColor: 'text-teal-600' },
  { icon: FlaskConical, title: 'Upgraded Laboratories', desc: 'Modern labs with latest medical equipment for hands-on practical training.', color: 'from-blue-100 to-blue-50', iconColor: 'text-blue-600' },
  { icon: Hospital, title: 'Comprehensive Clinical Exposure', desc: 'Extensive rotations at leading hospitals for real-world readiness.', color: 'from-emerald-100 to-emerald-50', iconColor: 'text-emerald-600' },
  { icon: UserCheck, title: 'Student-Centered Learning', desc: 'Personalized attention and mentorship for every student\'s growth.', color: 'from-violet-100 to-violet-50', iconColor: 'text-violet-600' },
  { icon: ShieldCheck, title: 'Strong Ethical Values', desc: 'Integrity, empathy, and professional ethics at the core of education.', color: 'from-amber-100 to-amber-50', iconColor: 'text-amber-600' },
  { icon: Trees, title: 'Serene Learning Environment', desc: 'Peaceful Devgad campus perfect for focused learning.', color: 'from-cyan-100 to-cyan-50', iconColor: 'text-cyan-600' },
  { icon: Building2, title: 'State-of-the-Art Infrastructure', desc: 'Modern classrooms, smart boards, and well-equipped facilities.', color: 'from-rose-100 to-rose-50', iconColor: 'text-rose-600' },
  { icon: Briefcase, title: 'Placement Assistance', desc: 'Dedicated cell for career support after graduation.', color: 'from-indigo-100 to-indigo-50', iconColor: 'text-indigo-600' },
]

const fullFeature = { icon: BadgeCheck, title: 'Approved & Recognized', desc: 'Fully approved by INC and affiliated to Maharashtra Nursing Council, Mumbai.', color: 'from-teal-100 to-teal-50', iconColor: 'text-teal-600' }

function FeatureCard({ icon: Icon, title, desc, color, iconColor, num }) {
  return (
    <div className="why-card bg-white rounded-2xl p-6 border border-gray-100 shadow-sm scroll-reveal group">
      <div className="flex items-start gap-4">
        <div className={`why-icon w-[3.25rem] h-[3.25rem] min-w-[3.25rem] rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        <div>
          <span className="why-num text-xs font-bold text-gray-300 tracking-wider block mb-1">{String(num).padStart(2, '0')}</span>
          <h3 className="text-[15px] font-bold text-gray-900 mb-1.5 leading-snug">{title}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
        </div>
      </div>
      <style>{`
        .why-card:hover .why-icon { transform: scale(1.15) rotate(-5deg); }
        .why-icon { transition: all 0.4s ease; }
        .why-card:hover .why-num { color: #0d9488; }
        .why-num { transition: color 0.3s ease; }
        .why-card { transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .why-card:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 20px 50px -10px rgba(13,148,136,0.18); }
      `}</style>
    </div>
  )
}

export default function WhyUsSection() {
  const ref = useScrollReveal()

  return (
    <section id="why-us" className="py-24 lg:py-32 bg-gradient-to-b from-white via-teal-50/30 to-white relative overflow-hidden" ref={ref}>
      <div className="absolute top-20 left-0 w-72 h-72 bg-teal-100/40 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 scroll-reveal">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-[50px] h-1 rounded" style={{ background: 'linear-gradient(90deg, #0d9488, #2dd4bf)' }} />
            <span className="text-teal-600 text-sm font-bold tracking-wider uppercase">Why Choose Us</span>
            <div className="w-[50px] h-1 rounded" style={{ background: 'linear-gradient(90deg, #2dd4bf, #0d9488)' }} />
          </div>
          <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 tracking-tight mb-5 leading-tight">
            Why MPNC is the <span className="text-teal-600">Right Choice</span> for You
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            We go beyond textbooks to build well-rounded nursing professionals equipped with knowledge, skills, and compassion.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Image */}
          <div className="scroll-reveal order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={nurseImage2}
                alt="Nursing Students at MPNC Devgad"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/50 via-transparent to-teal-900/10 rounded-3xl" />
            </div>
            {/* Decorative borders */}
            <div className="absolute top-0 left-0 right-0 bottom-0 border-2 border-teal-200/20 rounded-3xl -z-10" style={{ margin: '-8px' }} />
            <div className="absolute top-0 left-0 right-0 bottom-0 border-2 border-teal-200/8 rounded-3xl -z-10" style={{ margin: '-16px' }} />

            {/* Overlay Stats */}
            <div className="relative z-10 flex gap-4" style={{ marginTop: '-80px' }}>
              <div className="flex-1 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-white/50">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-teal-100 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-gray-900">500+</div>
                    <div className="text-xs text-gray-500 font-medium">Happy Alumni</div>
                  </div>
                </div>
              </div>
              <div className="flex-1 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-white/50">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-gray-900">95%</div>
                    <div className="text-xs text-gray-500 font-medium">Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Cards */}
          <div className="order-1 lg:order-2 space-y-4">
            {[features.slice(0, 2), features.slice(2, 4), features.slice(4, 6), features.slice(6, 8)].map((row, ri) => (
              <div key={ri} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {row.map((f, ci) => (
                  <FeatureCard key={f.title} {...f} num={ri * 2 + ci + 1} />
                ))}
              </div>
            ))}

            {/* Full width 9th */}
            <FeatureCard {...fullFeature} num={9} />

            {/* CTA */}
            <div className="pt-2 scroll-reveal">
              <Link
                to="/contact"
                className="contact-cta-btn inline-flex items-center gap-3 text-white font-bold px-9 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-base"
                style={{ background: 'linear-gradient(135deg, #0d9488, #0f766e)', boxShadow: 'rgba(13,148,136,0.25) 0px 10px 15px -3px' }}
              >
                <MessageCircle className="w-5 h-5" />
                Contact Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}