import { motion } from 'framer-motion'
import { Instagram, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      className="py-12 px-6"
      style={{ borderTop: '1px solid rgba(212,168,67,0.15)' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-2xl font-black tracking-[0.3em] gold-gradient"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          APEX FORJA
        </motion.h2>

        <div className="flex items-center gap-5">
          <motion.a
            href="#"
            whileHover={{ scale: 1.15, color: '#D4A843' }}
            className="transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.4)' }}
            aria-label="Instagram"
          >
            <Instagram size={22} />
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.15, color: '#D4A843' }}
            className="transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.4)' }}
            aria-label="WhatsApp"
          >
            <MessageCircle size={22} />
          </motion.a>
        </div>

        <p
          className="text-white/30 text-xs tracking-widest uppercase"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          © 2026 Apex Forja. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
