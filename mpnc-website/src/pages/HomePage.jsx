import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Phone,
  Stethoscope,
  Syringe,
  Pill,
  ChevronDown,
} from "lucide-react";
import AboutSection from "../sections/AboutSection.jsx";
import WhyUsSection from "../sections/WhyUsSection.jsx";
import nurseImage from "../assets/nurse.jpg";
import CoursesPage from "./CoursesPage.jsx";
import FacilitiesPage from "./FacilitiesPage.jsx";

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-900">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          {/* ✅ Demo college photo — replace this URL with your actual image */}
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80"
            alt="Mukundrav Phatak Nursing College Campus"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/90 via-teal-800/80 to-slate-900/90" />
        </div>

        {/* Floating Icons (Decorative) */}
        <div className="absolute top-[28%] right-[14%] hidden lg:block animate-bounce duration-[6000ms] z-10">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
            <Stethoscope className="w-7 h-7 text-white/50" />
          </div>
        </div>
        <div className="absolute bottom-[30%] right-[22%] hidden lg:block animate-bounce duration-[6000ms] delay-1000 z-10">
          <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/10">
            <Syringe className="w-5 h-5 text-white/40" />
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 py-32 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8 animate-fade-up">
              <span className="w-2 h-2 bg-teal-300 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-white/90">
                Managed by Sunita Shantaram Charitable Trust
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-6 animate-fade-up [animation-delay:200ms] opacity-0">
              Mukundrav Phatak
              <span className="block text-teal-300">Nursing College</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl animate-fade-up [animation-delay:400ms] opacity-0">
              Empowering Healthcare Heroes Through Excellence in Nursing
              Education. Leading Nursing College in Sindhudurg District.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-up [animation-delay:600ms] opacity-0">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 bg-white text-teal-900 font-bold px-8 py-4 rounded-2xl shadow-xl hover:bg-teal-50 transition-all"
              >
                Apply Now
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/25 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all"
              >
                <Phone className="w-5 h-5" /> Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce z-20">
          <span className="text-white/40 text-xs font-medium tracking-widest uppercase">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5 text-white/40" />
        </div> */}
      </section>

      <AboutSection />
      <WhyUsSection />
      <CoursesPage />
      <FacilitiesPage />
      {/* <CareerPage/> */}
    </>
  );
}
