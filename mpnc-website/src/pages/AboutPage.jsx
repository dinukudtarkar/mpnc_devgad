import { Award, Check, ArrowRight, Target, Eye, Users, GraduationCap, Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'
import nurseImage from '../assets/nurse.jpg';

export default function AboutPage() {
  const ref = useScrollReveal()

  const members = [
    { name: "Mr. Pramod Jathar", role: "President" },
    { name: "Adv. Ajitrav Gogte", role: "President-Local Service Committee" },
    { name: "Mrs. Nirja Jathar", role: "Trustee" },
    { name: "Mr. Mahadev Kande", role: "Trustee" },
    { name: "Mrs. Mansi Walve", role: "Trustee" },
    { name: "Mr. Mangesh Walve", role: "Trustee" },
    { name: "Mr. Abhishek Jathar", role: "Trustee" },
    { name: "Dr. Ramdas Borkar", role: "Trustee" },
    { name: "Dr. Vidyadhar Tayshete", role: "Trustee" },
    { name: "Mr. Suresh Jathar", role: "Trustee" }
  ];

  const faculty = [
    { name: "Mahesh Khot", role: "Administrative Officer" },
    { name: "Prakash Dhale", role: "Principal" },
    { name: "Puja Malap", role: "Vice Principal" },
    { name: "Hrutuja Naik", role: "Nursing Tutor" },
    { name: "Supriya Phatak", role: "Nursing Tutor" },
    { name: "Anuja Pawar", role: "Nursing Tutor" },
    { name: "Anushree Bapat", role: "Librarian" },
    { name: "Yogita Amrapurkar", role: "Head Clerk" }
  ];

  return (
    <div className="bg-white" ref={ref}>
      {/* Hero Section / Our Story */}
      <section className="pt-28 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          <SectionHeader label="Our Story" title="Shaping the Future of" highlight="Healthcare" />

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="scroll-reveal relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src={nurseImage} alt="Nursing College" className="w-full h-[600px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100 max-w-[240px]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-gray-900">INC</div>
                    <div className="text-xs text-gray-500 font-medium tracking-wide">Approved Institution</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="scroll-reveal space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Dedicated to Excellence</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-base">
                <p>
                  Mukundrav Phatak Nursing College, Devgad, an esteemed institution managed by the Sunita Shantaram Education Trust, 
                  is at the forefront of nurturing a new generation of healthcare professionals dedicated to excellence in nursing.
                </p>
                <p>
                  Located in the picturesque coastal town of Devgad, our campus is ideally situated to provide an enriching environment 
                  that promotes peace and focus. The lush green surroundings and the calming influence of the sea provide a perfect setting 
                  for students to immerse themselves in their studies.
                </p>
                <p>
                  Our campus is equipped with cutting-edge infrastructure. Every facility is designed to support the holistic development 
                  of our nursing students, from theoretical coursework to hands-on clinical training in our modern simulation labs.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-100">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-teal-600" />
                  <span className="text-sm font-semibold text-gray-700">Expert Mentorship</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-teal-600" />
                  <span className="text-sm font-semibold text-gray-700">Soft Skill Focus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-teal-900 text-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/10 scroll-reveal">
              <Target className="w-12 h-12 text-teal-300 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-teal-50/80 leading-relaxed">
                To empower nursing students with comprehensive knowledge, practical skills, and strong ethical values 
                that foster professional excellence. We aim to create an environment of academic growth where 
                students learn, serve, and lead with integrity.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/10 scroll-reveal">
              <Eye className="w-12 h-12 text-teal-300 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-teal-50/80 leading-relaxed">
                To be a leading center of excellence in nursing education, recognized for innovation, research, and compassionate care. 
                We envision shaping a generation who combine scientific knowledge with deep human values.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/3 scroll-reveal">
              <div className="inline-block p-3 bg-teal-100 rounded-2xl mb-4">
                <Building2 className="w-8 h-8 text-teal-700" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Sunita Shantaram Education Trust</h2>
              <p className="text-gray-600 leading-relaxed">
                Founded with a noble vision to bring quality education to the rural regions of Konkan. 
                Guided by service and compassion, the Trust uplifts society through educational excellence 
                and social welfare initiatives like blood donation camps and health awareness drives.
              </p>
            </div>
            <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-3 gap-6 scroll-reveal">
              {members.map((member, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="text-teal-600 font-bold text-sm mb-1">{member.role}</div>
                  <div className="text-gray-900 font-semibold">{member.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Section (Brief) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-teal-50 rounded-[3rem] p-8 md:p-16 relative overflow-hidden scroll-reveal">
             <div className="relative z-10 max-w-3xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">General Nursing and Midwifery (GNM)</h2>
                <p className="text-gray-600 text-lg mb-8">
                  Our GNM program prepares dedicated professionals to deliver comprehensive healthcare. 
                  Combining strong theoretical foundations with extensive clinical training, we focus on 
                  maternal care, community health, and ethical practices.
                </p>
                <Link to="/courses" className="inline-flex items-center gap-3 bg-teal-700 text-white px-8 py-4 rounded-2xl font-bold hover:bg-teal-800 transition-colors">
                  View Full Course Details <ArrowRight className="w-5 h-5" />
                </Link>
             </div>
             <GraduationCap className="absolute -bottom-10 -right-10 w-64 h-64 text-teal-100/50 -rotate-12" />
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 scroll-reveal">
            <Users className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gray-900">Our Esteemed Faculty</h2>
            <p className="text-gray-500 mt-4">The dedicated team behind our students' success</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 scroll-reveal">
            {faculty.map((member, i) => (
              <div key={i} className="text-center group">
                {/* <div className="w-24 h-24 bg-teal-100 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:bg-teal-600 transition-colors">
                  <span className="text-teal-700 group-hover:text-white font-bold text-xl">
                    {member.name.charAt(0)}
                  </span>
                </div> */}
                <h4 className="font-bold text-gray-900">{member.name}</h4>
                <p className="text-sm text-teal-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}