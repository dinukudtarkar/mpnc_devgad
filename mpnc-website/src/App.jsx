import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import WhyUsPage from './pages/WhyUsPage.jsx'
import CoursesPage from './pages/CoursesPage.jsx'
import CareerPage from './pages/CareerPage.jsx'
import FacilitiesPage from './pages/FacilitiesPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import ToastProvider from './context/ToastContext.jsx'
import CourseDetailsPage from './pages/CourseDetailsPage.jsx'

export default function App() {
  return (
    <ToastProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/courseDetails" element={<CourseDetailsPage />} />
      </Routes>
      <Footer />
      <BackToTop />
    </ToastProvider>
  )
}