import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Como recebo meu pack?',
    a: 'Após o pagamento, você recebe o link de download por e-mail em até 5 minutos.',
  },
  {
    q: 'Posso usar comercialmente?',
    a: 'Sim! Todos os packs possuem licença para uso comercial.',
  },
  {
    q: 'Os vídeos têm marca d\'água?',
    a: 'Não. Todos os vídeos são entregues sem marca d\'água, prontos para uso.',
  },
  {
    q: 'Aceita quais formas de pagamento?',
    a: 'Pix, cartão de crédito e boleto bancário.',
  },
]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-sm overflow-hidden"
      style={{
        backgroundColor: '#141414',
        border: '1px solid rgba(212,168,67,0.15)',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200"
        style={{ background: open ? 'rgba(212,168,67,0.05)' : 'transparent' }}
      >
        <span
          className="text-white font-semibold text-base"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 ml-4"
        >
          <ChevronDown size={20} style={{ color: '#D4A843' }} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div
              className="px-6 pb-5 text-white/60 text-sm leading-relaxed"
              style={{
                fontFamily: "'Raleway', sans-serif",
                borderTop: '1px solid rgba(212,168,67,0.1)',
                paddingTop: '16px',
              }}
            >
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section
      className="py-28 px-6"
      style={{ backgroundColor: '#080808' }}
      id="faq"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span
            className="text-xs tracking-[0.4em] uppercase text-gold/70 mb-4 block"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            Dúvidas
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            Perguntas <span className="gold-gradient">Frequentes</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((item, i) => (
            <FAQItem key={item.q} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
