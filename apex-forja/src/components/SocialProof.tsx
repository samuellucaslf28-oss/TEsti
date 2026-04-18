import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShoppingBag, Zap, ShieldCheck } from 'lucide-react'

interface StatProps {
  icon: React.ElementType
  value: string
  label: string
  delay: number
}

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1800
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{count}</span>
}

function Stat({ icon: Icon, value, label, delay }: StatProps) {
  const isNumeric = /^\+?\d+/.test(value)
  const numMatch = value.match(/\d+/)
  const numericVal = numMatch ? parseInt(numMatch[0]) : 0
  const prefix = value.startsWith('+') ? '+' : ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay }}
      className="flex flex-col items-center text-center"
    >
      <div
        className="inline-flex items-center justify-center w-16 h-16 rounded-sm mb-5"
        style={{
          background: 'rgba(212,168,67,0.08)',
          border: '1px solid rgba(212,168,67,0.25)',
        }}
      >
        <Icon size={28} style={{ color: '#D4A843' }} />
      </div>
      <div
        className="text-4xl sm:text-5xl font-black mb-2"
        style={{
          fontFamily: "'Cinzel', serif",
          background: 'linear-gradient(135deg, #D4A843, #F0D78C)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {isNumeric ? (
          <>
            {prefix}
            <AnimatedCounter target={numericVal} />
          </>
        ) : (
          value
        )}
      </div>
      <p
        className="text-white/60 text-sm tracking-wider uppercase"
        style={{ fontFamily: "'Raleway', sans-serif" }}
      >
        {label}
      </p>
    </motion.div>
  )
}

const stats = [
  { icon: ShoppingBag, value: '+500', label: 'Packs vendidos', delay: 0 },
  { icon: Zap, value: '100%', label: 'Digital — entrega imediata', delay: 0.15 },
  { icon: ShieldCheck, value: '★★★★★', label: 'Satisfação garantida', delay: 0.3 },
]

export default function SocialProof() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-px mb-16"
          style={{ background: 'linear-gradient(90deg, transparent, #D4A843, transparent)' }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          {stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-px mt-16"
          style={{ background: 'linear-gradient(90deg, transparent, #D4A843, transparent)' }}
        />
      </div>
    </section>
  )
}
