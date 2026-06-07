import {
  CheckCircle2,
  Clock,
  BookOpen,
  Languages,
  FileBadge,
  ArrowRight,
} from "lucide-react";
import { useToast } from "../context/ToastContext.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import nurseImage from "../assets/n3.png";
import { useNavigate } from 'react-router-dom'

export default function CoursesPage() {
  const ref = useScrollReveal();
  const showToast = useToast();
  const navigate = useNavigate()

  return (
    <section
      className="pt-28 pb-24 lg:pb-32 bg-white relative overflow-hidden"
      ref={ref}
    >
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-50" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <SectionHeader
          label="Our Programs"
          title="Explore Our"
          highlight="Course"
          description="A comprehensive program designed to create skilled nursing professionals ready for the healthcare industry."
        />

        <div className="max-w-4xl mx-auto scroll-reveal">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 relative">
                <img
                  src={nurseImage}
                  alt="GNM Course"
                  className="w-full h-full min-h-[280px] object-cover"
                />
                <div className="absolute top-5 left-5 bg-teal-600 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg">
                  3 Years Program
                </div>
              </div>
              <div className="md:col-span-3 p-8 lg:p-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-teal-100 text-teal-700 text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-wider">
                    GNM
                  </span>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-lg">
                    Admissions Open
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                  General Nursing & Midwifery (G.N.M.)
                </h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  A comprehensive diploma program that prepares students to
                  become competent nurses capable of providing holistic patient
                  care in various healthcare settings.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { icon: Clock, label: "Duration", value: "3 Years" },
                    {
                      icon: BookOpen,
                      label: "Eligibility",
                      value: "12th Pass",
                    },
                    {
                      icon: Languages,
                      label: "Medium",
                      value: "English & Marathi",
                    },
                    {
                      icon: FileBadge,
                      label: "Certification",
                      value: "Diploma",
                    },
                  ].map((d) => (
                    <div
                      key={d.label}
                      className="flex items-center gap-2.5 bg-gray-50 rounded-xl px-4 py-3"
                    >
                      <d.icon className="w-4 h-4 text-teal-500 shrink-0" />
                      <div>
                        <div className="text-xs text-gray-400 font-medium">
                          {d.label}
                        </div>
                        <div className="text-sm font-bold text-gray-800">
                          {d.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 mb-6">
                  {[
                    "Anatomy, Physiology & Microbiology foundations",
                    "Community Health Nursing & Midwifery training",
                    "Mental Health & Psychiatric Nursing included",
                  ].map((t) => (
                    <div key={t} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                      <span className="text-sm text-gray-600">{t}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => navigate("/courseDetails")}
                  className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3 rounded-xl text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #0d9488, #0f766e)",
                  }}
                >
                  View Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
