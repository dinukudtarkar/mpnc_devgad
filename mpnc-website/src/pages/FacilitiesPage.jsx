import { BedDouble, Microscope, Presentation, Library } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'

// 1. Imports are correct (fixed the double slash in classroom)
import lab from '../assets/lab.jpg';
import libraryI from '../assets/library.jpg';
import hostel from '../assets/hostel.jpg';
import classroom from '../assets/classroom.png';

const facilities = [
  { 
    icon: BedDouble, 
    title: 'Hostel Facilities', 
    desc: 'Safe, comfortable hostel with nutritious meals, 24/7 security, and a homely environment.', 
    img: hostel // 2. Removed quotes: using the variable, not a string
  },
  { 
    icon: Microscope, 
    title: 'Modern Laboratories', 
    desc: 'Fully equipped labs — Anatomy, Nutrition, Community Health, and MCH.', 
    img: lab // 2. Removed quotes
  },
  { 
    icon: Presentation, 
    title: 'Smart Classrooms', 
    desc: 'AC classrooms with smart boards, projectors, and audio-visual aids.', 
    img: classroom // 2. Removed quotes
  },
  { 
    icon: Library, 
    title: 'Well-Stocked Library', 
    desc: 'Extensive collection of textbooks, journals, e-resources, and study spaces.', 
    img: libraryI // 2. Removed quotes
  },
]

export default function FacilitiesPage() {
  const ref = useScrollReveal()

  return (
    <section className="pt-28 pb-24 lg:pb-32 bg-white relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader 
            label="Our Facilities" 
            title="World-Class" 
            highlight="Infrastructure" 
            description="Modern facilities that support effective learning, comfortable living, and overall student well-being." 
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((f) => (
            <div key={f.title} className="scroll-reveal facility-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-400 hover:-translate-y-2 hover:shadow-xl relative">
              <div className="relative h-48 overflow-hidden">
                {/* 3. f.img now correctly contains the processed image path */}
                <img 
                  src={f.img} 
                  alt={f.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <f.icon className="w-5 h-5 text-teal-600" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* 4. Moved the style tag outside the loop to clean up the DOM */}
      <style>{`
        .facility-card::after { 
            content:''; 
            position:absolute; 
            bottom:0; 
            left:0; 
            right:0; 
            height:4px; 
            background:linear-gradient(90deg,#0d9488,#2dd4bf); 
            transform:scaleX(0); 
            transition:transform 0.4s ease; 
            transform-origin:left; 
        } 
        .facility-card:hover::after { transform:scaleX(1); }
      `}</style>
    </section>
  )
}