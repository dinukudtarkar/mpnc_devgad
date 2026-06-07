import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 w-12 h-12 bg-teal-600 text-white rounded-xl shadow-lg flex items-center justify-center z-40 transition-all duration-300 hover:bg-teal-700 hover:-translate-y-1 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      style={{ boxShadow: 'rgba(13,148,136,0.3) 0px 10px 15px -3px' }}
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  )
}