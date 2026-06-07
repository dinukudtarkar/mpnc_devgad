export default function SectionHeader({ label, title, highlight, description, center = true }) {
  return (
    <div className={`max-w-2xl mb-16 scroll-reveal ${center ? 'mx-auto text-center' : ''}`}>
      <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
        <div className="w-[50px] h-1 rounded" style={{ background: 'linear-gradient(90deg, #0d9488, #2dd4bf)' }} />
        <span className="text-teal-600 text-sm font-bold tracking-wider uppercase">{label}</span>
        <div className="w-[50px] h-1 rounded" style={{ background: 'linear-gradient(90deg, #2dd4bf, #0d9488)' }} />
      </div>
      <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mb-4 leading-tight">
        {title} <span className="text-teal-600">{highlight}</span>
      </h2>
      {description && <p className="text-gray-500 text-lg leading-relaxed">{description}</p>}
    </div>
  )
}