import { Link } from 'react-router-dom'
// import { HeartPulse, Facebook, Instagram, Youtube, Twitter, ChevronRight, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { HeartPulse,   ChevronRight, MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* College Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-bold text-white tracking-tight">MPNC Devgad</span>
                <span className="block text-[10px] text-gray-400 font-medium tracking-wide uppercase">Sunita Shantaram Trust</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A premier nursing institution in Sindhudurg district, committed to excellence in healthcare education.
            </p>
            {/* <div className="flex items-center gap-3">
              {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-teal-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/courses', label: 'Courses' },
                { to: '/facilities', label: 'Facilities' },
                { to: '/career', label: 'Career Opportunities' },
                { to: '/blog', label: 'Blog' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-gray-400 text-sm hover:text-teal-400 transition-colors flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5" /> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Programs</h4>
            <ul className="space-y-3">
              {['G.N.M. Program', 'Curriculum', 'Admission Process', 'Fee Structure', 'Scholarships'].map((l) => (
                <li key={l}>
                  <Link to="/courses" className="text-gray-400 text-sm hover:text-teal-400 transition-colors flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5" /> {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-gray-400 text-sm leading-relaxed">Mukundrav Phatak Nursing College, Devgad, Sindhudurg, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-gray-400 text-sm">+91 86687 54045</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-gray-400 text-sm">mpncdevgad@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-gray-400 text-sm">Mon - Sat: 9:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2025 Mukundrav Phatak Nursing College, Devgad. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((l) => (
                <a key={l} href="#" className="text-gray-500 text-sm hover:text-teal-400 transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}