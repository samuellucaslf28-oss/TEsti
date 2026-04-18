import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface ProductCardProps {
  badge: string
  title: string
  description: string
  features: string[]
  price: string
  popular?: boolean
  buttonText: string
  delay?: number
}

export default function ProductCard({
  badge,
  title,
  description,
  features,
  price,
  popular = false,
  buttonText,
  delay = 0,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: popular ? -6 : -4 }}
      className="relative flex flex-col rounded-sm overflow-hidden"
      style={{
        backgroundColor: '#141414',
        border: popular
          ? '1px solid rgba(212,168,67,0.6)'
          : '1px solid rgba(212,168,67,0.2)',
        transform: popular ? 'scale(1.03)' : 'scale(1)',
        boxShadow: popular ? '0 0 40px rgba(212,168,67,0.2)' : 'none',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}
    >
      {popular && (
        <div
          className="absolute inset-0 pointer-events-none rounded-sm"
          style={{
            background:
              'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(212,168,67,0.08) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Badge */}
      <div
        className="px-6 pt-6 pb-0"
      >
        <span
          className="inline-block text-xs font-bold tracking-[0.3em] uppercase px-3 py-1 rounded-sm mb-4"
          style={{
            fontFamily: "'Cinzel', serif",
            backgroundColor: popular
              ? 'rgba(212,168,67,0.2)'
              : 'rgba(255,255,255,0.05)',
            color: popular ? '#F0D78C' : 'rgba(255,255,255,0.5)',
            border: popular
              ? '1px solid rgba(212,168,67,0.4)'
              : '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {badge}
        </span>
      </div>

      {/* Content */}
      <div className="px-6 pb-6 flex flex-col flex-1">
        <h3
          className="text-white text-2xl font-bold mb-3"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          {title}
        </h3>
        <p
          className="text-white/50 text-sm leading-relaxed mb-6"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          {description}
        </p>

        <ul className="space-y-3 mb-8 flex-1">
          {features.map((feat) => (
            <li key={feat} className="flex items-start gap-3">
              <Check size={16} className="mt-0.5 shrink-0" style={{ color: '#D4A843' }} />
              <span
                className="text-white/70 text-sm"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                {feat}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <div className="mb-6">
            <span
              className="text-4xl font-black"
              style={{
                fontFamily: "'Cinzel', serif",
                color: popular ? '#F0D78C' : '#D4A843',
              }}
            >
              {price}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 font-bold text-sm tracking-[0.25em] uppercase rounded-sm transition-all duration-300"
            style={{
              fontFamily: "'Cinzel', serif",
              background: popular
                ? 'linear-gradient(135deg, #D4A843, #F0D78C, #D4A843)'
                : 'transparent',
              color: popular ? '#0A0A0A' : '#D4A843',
              border: popular ? 'none' : '1px solid rgba(212,168,67,0.5)',
              boxShadow: popular ? '0 0 20px rgba(212,168,67,0.3)' : 'none',
            }}
          >
            {buttonText}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
