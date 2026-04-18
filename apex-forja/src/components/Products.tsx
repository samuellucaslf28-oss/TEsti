import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'

const products = [
  {
    badge: 'STARTER',
    title: 'Pack de Vídeos STARTER',
    description: 'Ideal para quem está começando. Vídeos prontos para usar nas redes sociais.',
    features: [
      '10 vídeos editados em alta qualidade',
      'Formatos otimizados para Reels/TikTok/Shorts',
      'Uso comercial liberado',
    ],
    price: 'R$ 29,90',
    popular: false,
    buttonText: 'ADQUIRIR AGORA',
  },
  {
    badge: 'STANDARD ★ MAIS POPULAR',
    title: 'Pack de Vídeos STANDARD',
    description:
      'O pack completo para quem quer se destacar. Mais volume, mais variedade, mais impacto.',
    features: [
      '30 vídeos editados em alta qualidade',
      'Formatos para Reels/TikTok/Shorts + Stories',
      'Trilhas sonoras inclusas',
      'Uso comercial liberado',
    ],
    price: 'R$ 59,90',
    popular: true,
    buttonText: 'ADQUIRIR AGORA',
  },
  {
    badge: 'WALLPAPERS',
    title: 'Pack de Wallpapers',
    description:
      'Wallpapers exclusivos para celular e desktop. Estética dark, premium e marcante.',
    features: [
      '20 wallpapers em 4K',
      'Versões para celular e desktop',
      'Estilo dark/premium/minimalista',
      'Uso pessoal e comercial',
    ],
    price: 'R$ 19,90',
    popular: false,
    buttonText: 'ADQUIRIR AGORA',
  },
]

const Products = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section
      ref={ref}
      id="products"
      className="py-28 px-6"
      style={{ backgroundColor: '#080808' }}
    >
      <div className="max-w-6xl mx-auto">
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
            Nossos Packs
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            Escolha seu <span className="gold-gradient">Pack</span>
          </h2>
          <p
            className="text-white/50 text-lg max-w-xl mx-auto"
            style={{ fontFamily: "'Raleway', sans-serif" }}
          >
            Conteúdo de alto nível, pronto para elevar sua presença digital.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {products.map((product, i) => (
            <ProductCard key={product.title} {...product} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  )
})

Products.displayName = 'Products'

export default Products
