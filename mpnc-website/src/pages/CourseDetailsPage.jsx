import { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "../context/ToastContext.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import nurseImage from "../assets/n3.png";

export default function CourseDetailsPage() {
  const ref = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();
  const ref4 = useScrollReveal();
  const ref5 = useScrollReveal();
  const ref6 = useScrollReveal();
  const ref7 = useScrollReveal();

  const showToast = useToast();

  const [activeYear, setActiveYear] = useState("first");

  const highlights = [
    { label: "Duration", value: "3 Years" },
    { label: "Eligibility", value: "12th Pass (Any Stream)" },
    { label: "Medium", value: "English & Marathi" },
    { label: "Certification", value: "Diploma in G.N.M." },
  ];

  const subjects = {
    first: {
      label: "First Year",
      items: [
        { name: "Anatomy & Physiology" },
        { name: "Microbiology" },
        { name: "Fundamentals of Nursing" },
        { name: "Psychology" },
        { name: "Sociology" },
        { name: "Nutrition & Biochemistry" },
        { name: "Personal Hygiene & First Aid" },
      ],
    },

    second: {
      label: "Second Year",
      items: [
        { name: "Medical Surgical Nursing" },
        { name: "Pharmacology" },
        { name: "Community Health Nursing" },
        { name: "Communicable Diseases" },
        { name: "Orthopedic & Emergency Nursing" },
      ],
    },

    third: {
      label: "Third Year",
      items: [
        { name: "Midwifery & Gynecology" },
        { name: "Pediatric Nursing" },
        { name: "Mental Health Nursing" },
        { name: "Psychiatric Nursing" },
        { name: "Community Health Practice" },
        { name: "Nursing Administration & Education" },
      ],
    },
  };

  const practicalTraining = [
    {
      title: "Hospital Clinical Training",
      desc: "Hands-on patient care experience in real hospital environments under expert supervision.",
    },
    {
      title: "Community Health Visits",
      desc: "Field visits to rural and urban communities for public health awareness and outreach.",
    },
    {
      title: "Maternal & Child Healthcare",
      desc: "Practical exposure to maternity wards, labor rooms, and child immunization programs.",
    },
    {
      title: "Emergency Ward Training",
      desc: "Fast-paced training in emergency departments handling trauma and critical cases.",
    },
    {
      title: "ICU & Operation Theatre",
      desc: "Observation and assisted participation in intensive care and surgical procedures.",
    },
    {
      title: "Internship Programs",
      desc: "Structured internship placements in leading healthcare institutions for real-world readiness.",
    },
  ];

  const careers = [
    { role: "Staff Nurse", where: "Hospitals & Clinics" },
    { role: "Community Health Nurse", where: "PHC & CHC Centers" },
    { role: "ICU Nurse", where: "Intensive Care Units" },
    { role: "Emergency Care Nurse", where: "Emergency Departments" },
    { role: "Pediatric Nurse", where: "Children Hospitals" },
    { role: "Operation Theatre Nurse", where: "Surgical Units" },
    { role: "Home Care Nurse", where: "Home Healthcare" },
    { role: "Government Hospital Nurse", where: "Govt. Healthcare" },
  ];

  const higherEducation = [
    "B.Sc. Nursing",
    "Post Basic B.Sc. Nursing",
    "Specialized Nursing Courses",
  ];

  const whyChoose = [
    {
      title: "Strong Practical & Clinical Training",
      desc: "Extensive hospital and community-based practical exposure throughout the course.",
    },
    {
      title: "Experienced Teaching Faculty",
      desc: "Learn from qualified and experienced nursing professionals and doctors.",
    },
    {
      title: "Career-Oriented Curriculum",
      desc: "Curriculum designed to meet current healthcare industry standards and demands.",
    },
    {
      title: "Growing Demand in Healthcare",
      desc: "Nurses are in high demand across India and internationally.",
    },
    {
      title: "Opportunities in India & Abroad",
      desc: "G.N.M. diploma is recognized globally, opening doors to international careers.",
    },
    {
      title: "Holistic Personality Development",
      desc: "Focus on communication, ethics, empathy, and professional conduct.",
    },
  ];

  const admissionSteps = [
    {
      step: "01",
      title: "Fill the Admission Form",
      desc: "Complete the online or offline application form with accurate details.",
    },
    {
      step: "02",
      title: "Submit Required Documents",
      desc: "Provide all necessary academic and identity documents for verification.",
    },
    {
      step: "03",
      title: "Eligibility Verification",
      desc: "Our team will verify your documents and confirm eligibility for the program.",
    },
    {
      step: "04",
      title: "Admission Confirmation",
      desc: "Upon successful verification, receive your admission confirmation and joining details.",
    },
  ];

  const documents = [
    "10th & 12th Marksheet",
    "Leaving Certificate",
    "Aadhaar Card",
    "Passport Size Photographs",
    "Caste Certificate (If Applicable)",
  ];

  const yearColorMap = {
    first: {
      bg: "bg-teal-50",
      border: "border-teal-200",
      active: "bg-teal-600",
    },

    second: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      active: "bg-blue-600",
    },

    third: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      active: "bg-purple-600",
    },
  };

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative min-h-[420px] lg:min-h-[500px] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img
            src={nurseImage}
            alt="GNM Nursing"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-teal-900/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-28">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-6">
            <Link to="/courses" className="hover:text-white">
              Courses
            </Link>
            <span>/</span>
            <span className="text-teal-300">G.N.M.</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-300/30 rounded-full px-4 py-2 mb-5">
            <span className="text-xs font-semibold text-teal-100 uppercase">
              Admissions Open
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-5">
            General Nursing &<span className="text-teal-300"> Midwifery</span>
          </h1>

          <p className="max-w-2xl text-lg text-white/70 leading-relaxed">
            A comprehensive diploma program designed to develop skilled,
            compassionate, and professional nurses for modern healthcare
            services.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-20 lg:py-28 bg-white" ref={ref}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            label="Course Overview"
            title="Building the Foundation of"
            highlight="Nursing Excellence"
            description="The G.N.M. course focuses on developing qualified nurses who can provide complete patient care and support healthcare teams efficiently."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all"
              >
                <div className="text-xs uppercase tracking-wider text-gray-400 mb-2">
                  {item.label}
                </div>

                <div className="text-lg font-bold text-gray-900">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="py-20 lg:py-28 bg-gray-50" ref={ref2}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            label="Curriculum"
            title="Subjects"
            highlight="Covered"
            description="Well-structured curriculum spread across three years."
          />

          <div className="flex flex-wrap justify-center gap-3 mt-12 mb-10">
            {Object.entries(subjects).map(([key, year]) => {
              const colors = yearColorMap[key];
              const isActive = activeYear === key;

              return (
                <button
                  key={key}
                  onClick={() => setActiveYear(key)}
                  className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? `${colors.active} text-white`
                      : `bg-white border border-gray-200 text-gray-600`
                  }`}
                >
                  {year.label}
                </button>
              );
            })}
          </div>

          {Object.entries(subjects).map(([key, year]) => {
            const colors = yearColorMap[key];
            const isActive = activeYear === key;

            return (
              <div key={key} className={isActive ? "block" : "hidden"}>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {year.items.map((subject) => (
                    <div
                      key={subject.name}
                      className={`${colors.bg} border ${colors.border} rounded-2xl p-5`}
                    >
                      <h3 className="font-semibold text-gray-800">
                        {subject.name}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PRACTICAL */}
      <section className="py-20 lg:py-28 bg-white" ref={ref3}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            label="Hands-On Experience"
            title="Practical Training &"
            highlight="Internship"
            description="Students receive extensive practical exposure through hospital rotations and community visits."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {practicalTraining.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl transition-all"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS */}
      <section className="py-20 lg:py-28 bg-slate-900" ref={ref4}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            label="Career Path"
            title="Career"
            highlight="Opportunities"
            description="Work in diverse healthcare settings across India and abroad."
            dark
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {careers.map((career) => (
              <div
                key={career.role}
                className="bg-white/5 border border-white/10 rounded-2xl p-5"
              >
                <h3 className="text-white font-bold mb-1">{career.role}</h3>

                <p className="text-white/50 text-sm">{career.where}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">
              Higher Education Opportunities
            </h3>

            <div className="flex flex-wrap gap-3">
              {higherEducation.map((item) => (
                <div
                  key={item}
                  className="bg-teal-500/15 border border-teal-400/20 text-teal-100 px-5 py-3 rounded-xl text-sm font-semibold"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-20 lg:py-28 bg-white" ref={ref5}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            label="Our Advantage"
            title="Why Choose"
            highlight="G.N.M.?"
            description="Discover what makes our program a preferred choice."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {whyChoose.map((item, index) => (
              <div
                key={item.title}
                className="border border-gray-100 rounded-2xl p-7 hover:shadow-xl transition-all"
              >
                <div className="text-5xl font-black text-gray-100 mb-5">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSION */}
      <section className="py-20 lg:py-28 bg-gray-50" ref={ref6}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            label="How to Join"
            title="Admission"
            highlight="Process"
            description="Simple and transparent admission process."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {admissionSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-gray-100 p-7"
              >
                <div className="text-4xl font-black text-teal-100 mb-5">
                  {item.step}
                </div>

                <h3 className="text-base font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 max-w-3xl mx-auto bg-white border border-gray-100 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Required Documents
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {documents.map((doc) => (
                <div
                  key={doc}
                  className="bg-gray-50 rounded-xl px-5 py-4 text-sm font-medium text-gray-700"
                >
                  {doc}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 lg:py-28 bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800"
        ref={ref7}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center bg-white/15 border border-white/20 rounded-full px-5 py-2 mb-6">
            <span className="text-sm font-semibold text-white">
              Limited Seats Available
            </span>
          </div>

          <h2 className="text-3xl lg:text-5xl font-black text-white mb-5">
            Start Your Journey in Healthcare Today
          </h2>

          <p className="text-lg text-white/70 leading-relaxed mb-10">
            Become a caring and skilled healthcare professional with the G.N.M.
            program and contribute to society through compassionate nursing
            services.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              onClick={() => showToast("Redirecting to admission form!")}
              className="bg-white text-teal-700 font-bold px-8 py-4 rounded-2xl hover:bg-teal-50 transition-all"
            >
              Apply Now
            </Link>

            <a
              href="tel:+919876543210"
              className="bg-white/15 border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/25 transition-all"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
