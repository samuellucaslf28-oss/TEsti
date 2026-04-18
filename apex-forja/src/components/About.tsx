import { motion } from 'framer-motion'
import { Zap, Diamond, TrendingUp } from 'lucide-react'

const cards = [
  {
    icon: Diamond,
    title: 'Qualidade Premium',
    desc: 'Cada arquivo entregue com resolução máxima e acabamento profissional.',
  },
  {
    icon: Zap,
    title: 'Exclusividade',
    desc: 'Materiais únicos criados para destacar sua marca acima da média.',
  },
  {
    icon: TrendingUp,
    title: 'Resultado Real',
    desc: 'Conteúdo otimizado para engajamento e crescimento nas redes sociais.',
  },
]

export default function About() {
  return (
    <section className="py-28 px-6" id="about">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs tracking-[0.4em] uppercase text-gold/70 mb-4 block"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            Sobre a Marca
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            O que é a{' '}
            <span className="gold-gradient">Apex Forja</span>?
          </h2>
          <p
            className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            A Apex Forja entrega packs de conteúdo premium prontos para uso.
            Vídeos e wallpapers criados para destacar sua presença digital e
            elevar seu nível.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -4 }}
                className="gold-border-glow rounded-sm p-8 text-center"
                style={{ backgroundColor: '#141414' }}
              >
                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-sm mb-5"
                  style={{
                    background: 'rgba(212,168,67,0.1)',
                    border: '1px solid rgba(212,168,67,0.3)',
                  }}
                >
                  <Icon size={24} style={{ color: '#D4A843' }} />
                </div>
                <h3
                  className="text-white font-semibold text-lg mb-3"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-white/50 text-sm leading-relaxed"
                  style={{ fontFamily: "'Raleway', sans-serif" }}
                >
                  {card.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
