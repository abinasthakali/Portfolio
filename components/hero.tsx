'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star, Asterisk } from 'lucide-react'

const GOLD = '#C8912A'

const floatingIcons = [
  {
    id: 'idea',
    src: '/idea.png',
    alt: 'Idea',
    size: 300,
    // top-right (thinking bubble)
    initial: { x: -40, y: -380 },
    animate: {
      x: [180, 195, 170, 185, 180],
      y: [-100, -115, -85, -105, -100],
      rotate: [0, 5, -3, 2, 0],
      scale: [1, 1.1, 0.92, 1.06, 1],
    },
    duration: 8,
  },
  {
    id: 'universe',
    src: '/universe.png',
    alt: 'Universe',
    size: 115,
    // top-left
    initial: { x: -200, y: -180 },
    animate: {
      x: [-200, -185, -215, -195, -200],
      y: [-180, -200, -165, -190, -180],
      rotate: [0, -12, 8, -6, 0],
      scale: [1, 1.1, 0.92, 1.06, 1],
    },
    duration: 9,
  },
]

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-background px-6">

      {/* Very subtle radial glow behind the boy */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden
      >
        <div
          style={{
            width: 520,
            height: 520,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(200,145,42,0.12) 0%, rgba(99,102,241,0.08) 40%, transparent 70%)',
            animation: 'pulseGlow 5s ease-in-out infinite',
          }}
        />
      </div>

      {/* Center container — boy + floating icons all positioned relative to him */}
      <div 
        className="relative flex items-center justify-center scale-[0.65] sm:scale-90 md:scale-100 origin-center -translate-y-[5%] md:translate-y-0" 
        style={{ width: 560, height: 600 }}
      >

        {/* Floating icons — absolutely positioned relative to center */}
        {floatingIcons.map((icon) => (
          <motion.div
            key={icon.id}
            className="absolute z-20"
            style={{
              left: '50%',
              top: '50%',
              marginLeft: -icon.size / 2,
              marginTop: -icon.size / 2,
            }}
            initial={{ opacity: 0, scale: 0, x: icon.initial.x, y: icon.initial.y }}
            animate={{ opacity: 1, scale: 1, x: icon.initial.x, y: icon.initial.y }}
            transition={{ duration: 0.5, delay: 1.2, type: 'spring', bounce: 0.4 }}
          >
            <motion.div
              animate={{
                x: icon.animate.x.map((v) => v - icon.initial.x),
                y: icon.animate.y.map((v) => v - icon.initial.y),
                rotate: icon.animate.rotate,
                scale: icon.animate.scale,
              }}
              transition={{
                x: { duration: icon.duration, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
                y: { duration: icon.duration * 1.1, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
                rotate: { duration: icon.duration * 1.3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
                scale: { duration: icon.duration * 0.9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
              }}
            >
              <Image
                src={icon.src}
                alt={icon.alt}
                width={icon.size}
                height={icon.size}
                className="object-contain"
                style={{ filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.18))' }}
                draggable={false}
              />
            </motion.div>
          </motion.div>
        ))}

        {/* Boy — centered, sticker style */}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0, 5, 0],
            rotate: [0, 1.5, -1, 0.5, 0],
          }}
          transition={{
            opacity: { duration: 0.9, delay: 0.3 },
            scale: { duration: 0.9, delay: 0.3, type: 'spring', bounce: 0.25 },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            },
            rotate: {
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <Image
            src="/abinaswhitetshirt.png"
            alt="Abinas Thakali"
            width={500}
            height={600}
            className="object-contain sticker-photo"
            priority
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Bottom Content Row */}
      <div className="absolute bottom-6 md:bottom-10 left-0 w-full px-6 md:px-10 flex justify-between items-end overflow-hidden">
        {/* Circular Rotating "CONNECT" text */}
        <motion.a
          href="mailto:abinasthakali777@gmail.com"
          className="relative w-24 h-24 flex items-center justify-center shrink-0 cursor-pointer hover:scale-110 transition-transform duration-300"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
              </defs>
              <text className="text-[10px] font-bold uppercase tracking-[0.2em] fill-foreground/30">
                <textPath xlinkHref="#circlePath">
                  Connect • Connect • Connect •
                </textPath>
              </text>
            </svg>
          </motion.div>
          <Asterisk className="w-6 h-6 text-foreground/20 animate-[spin_3s_linear_infinite]" />
        </motion.a>

        {/* OPEN TO WORK Badge */}
        <motion.a
          href="mailto:abinasthakali777@gmail.com"
          className="flex items-center gap-4 text-right shrink-0 cursor-pointer group"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2 }}
        >
          <div className="flex flex-col group-hover:-translate-x-1 transition-transform duration-300">
            <span className="text-xl font-bold uppercase tracking-tight group-hover:text-[#C8912A] transition-colors duration-300">Open to work</span>
            <span className="text-xs text-foreground/40 font-medium">Based in Nepal</span>
          </div>
          <div className="w-10 h-10 rounded-full border border-foreground/10 flex items-center justify-center group-hover:border-[#C8912A]/50 group-hover:bg-[#C8912A]/10 transition-colors duration-300">
            <Asterisk className="w-5 h-5 text-foreground/80 group-hover:text-[#C8912A] transition-colors duration-300 animate-[spin_4s_linear_infinite]" />
          </div>
        </motion.a>
      </div>
    </section>
  )
}
