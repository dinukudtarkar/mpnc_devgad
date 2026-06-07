import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HeartPulse, Menu, ArrowRight } from "lucide-react";
import logo from "../assets/logo.png";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/why-us", label: "Why Us" },
  { to: "/courses", label: "Courses" },
  { to: "/facilities", label: "Facilities" },
  { to: "/career", label: "Careers" },
  { to: "/blog", label: "Blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setScrolled(window.scrollY > 80);
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
      style={{
        backdropFilter: scrolled ? "blur(24px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            {/* White container for the logo */}
            <div className="bg-white p-1.5 rounded-xl shadow-sm flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
              <div className="h-9 flex items-center">
                <img
                  src={logo}
                  alt="MPNC Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
            </div>

            <div className="leading-tight">
              <span
                className={`block text-sm font-bold tracking-tight ${scrolled ? "text-teal-800" : "text-white"}`}
              >
               MUKUNDRAV PHATAK NURSING COLLEGE
              </span>
              {/* <span
                className={`block text-[10px] font-medium tracking-wide uppercase ${scrolled ? "text-gray-400" : "text-white/60"}`}
              >
                MUKUNDRAV PHATAK NURSING COLLEGE
              </span> */}
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  location.pathname === link.to
                    ? scrolled
                      ? "text-teal-600 bg-teal-50"
                      : "text-white bg-white/15"
                    : scrolled
                      ? "text-gray-700 hover:text-teal-600 hover:bg-teal-50"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #0d9488, #0f766e)",
                boxShadow: "0 4px 15px rgba(13,148,136,0.3)",
              }}
            >
              Apply Now <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                scrolled
                  ? "bg-gray-100 hover:bg-teal-50"
                  : "bg-white/10 hover:bg-white/20"
              }`}
            >
              <Menu
                className={`w-5 h-5 ${scrolled ? "text-gray-600" : "text-white"}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-gray-100 shadow-xl px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                location.pathname === link.to
                  ? "text-teal-600 bg-teal-50"
                  : "text-gray-700 hover:text-teal-600 hover:bg-teal-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              to="/contact"
              className="block text-center text-white text-sm font-semibold px-6 py-3 rounded-xl"
              style={{
                background: "linear-gradient(135deg, #0d9488, #0f766e)",
              }}
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
