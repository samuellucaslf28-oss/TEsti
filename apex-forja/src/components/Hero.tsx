import { useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import Particles from '@tsparticles/react'
import { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useEffect, useState } from 'react'
import type { Container, Engine } from '@tsparticles/engine'

interface HeroProps {
  productsRef: React.RefObject<HTMLElement | null>
}

export default function Hero({ productsRef }: HeroProps) {
  const [engineReady, setEngineReady] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine)
    }).then(() => setEngineReady(true))
  }, [])

  const particlesLoaded = useCallback(async (_container?: Container) => {}, [])

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {engineReady && (
        <Particles
          id="hero-particles"
          particlesLoaded={particlesLoaded}
          className="absolute inset-0"
          options={{
            background: { color: { value: 'transparent' } },
            fpsLimit: 60,
            particles: {
              number: { value: 60, density: { enable: true } },
              color: { value: ['#D4A843', '#F0D78C', '#A8832E', '#ffffff'] },
              shape: { type: 'circle' },
              opacity: {
                value: { min: 0.1, max: 0.7 },
                animation: { enable: true, speed: 1, startValue: 'random' },
              },
              size: {
                value: { min: 1, max: 3 },
                animation: { enable: true, speed: 2, startValue: 'random' },
              },
              move: {
                enable: true,
                speed: { min: 0.5, max: 2 },
                direction: 'top',
                random: true,
                straight: false,
                outModes: { default: 'out' },
              },
            },
            detectRetina: true,
          }}
        />
      )}

      {/* Radial glow behind text */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,168,67,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span
            className="text-xs font-raleway tracking-[0.4em] uppercase text-gold/70"
          >
            Conteúdo Premium Digital
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-cinzel font-black text-6xl sm:text-8xl md:text-9xl leading-none tracking-wider mb-6"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          <span className="gold-gradient">APEX</span>
          <br />
          <span className="text-white">FORJA</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-px w-48 mx-auto mb-6"
          style={{ background: 'linear-gradient(90deg, transparent, #D4A843, transparent)' }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-raleway text-lg sm:text-xl md:text-2xl text-white/70 mb-10 tracking-wide max-w-2xl mx-auto"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          Conteúdo forjado para quem domina o digital
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          onClick={scrollToProducts}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="relative inline-flex items-center gap-3 px-10 py-4 font-cinzel font-bold text-sm tracking-[0.3em] uppercase text-[#0A0A0A] overflow-hidden"
          style={{
            fontFamily: "'Cinzel', serif",
            background: 'linear-gradient(135deg, #D4A843, #F0D78C, #D4A843)',
            boxShadow: '0 0 30px rgba(212,168,67,0.4)',
          }}
        >
          VER PACKS
          <span className="text-lg">↓</span>
        </motion.button>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0A0A0A, transparent)' }}
      />
    </section>
  )
}
