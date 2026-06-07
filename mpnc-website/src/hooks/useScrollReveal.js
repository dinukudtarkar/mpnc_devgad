import { useEffect, useRef } from 'react'

export default function useScrollReveal(threshold = 0.08) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 60)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    const items = el.querySelectorAll('.scroll-reveal')
    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [threshold])

  return ref
}