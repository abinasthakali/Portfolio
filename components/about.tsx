'use client'

import { Mail, Linkedin, Instagram, Download } from 'lucide-react'
import Image from 'next/image'
import { motion, Variants } from 'framer-motion'

const GOLD = '#C8912A'

const tools = [
  { name: 'Photoshop', logo: '/Photoshop-logo.png' },
  { name: 'Illustrator', logo: '/Illustrator-Logo-2015.png' },
  { name: 'Microsoft Office', logo: '/microsoft-office.png' },
  { name: 'Figma', logo: '/figma.png' },
]

// Repeat enough times so the marquee looks full
const marqueeTools = [...tools, ...tools, ...tools]

const socialLinks = [
  { icon: Mail, href: 'mailto:abinasthakali777@gmail.com', label: 'Email' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/abinasthakali', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/thakali777', label: 'Instagram' },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function About() {
  return (
    <section id="about" className="w-full px-8 md:px-16 py-24 pt-32 overflow-hidden">
      <motion.div
        className="max-w-5xl mx-auto space-y-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >

        {/* ── Hero Bio Row ── */}
        <motion.div
          className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24"
          variants={itemVariants}
        >
          {/* Left – Bio Text */}
          <div className="flex-1 max-w-xl flex flex-col items-center lg:items-start text-center lg:text-left">
            <p className="text-[1.75rem] md:text-[2.1rem] font-bold leading-[1.3] tracking-normal text-foreground">
              I&apos;m Abinas, a{' '}
              <span
                className="transition-all duration-300 cursor-default"
                style={{ color: GOLD }}
                onMouseEnter={e => (e.currentTarget.style.textShadow = `0 0 20px ${GOLD}88`)}
                onMouseLeave={e => (e.currentTarget.style.textShadow = 'none')}
              >Tourism Professional</span>
              {' '}with experience in{' '}
              <span
                className="transition-all duration-300 cursor-default"
                style={{ color: GOLD }}
                onMouseEnter={e => (e.currentTarget.style.textShadow = `0 0 20px ${GOLD}88`)}
                onMouseLeave={e => (e.currentTarget.style.textShadow = 'none')}
              >Client Correspondence</span>
              ,{' '}
              <span
                className="transition-all duration-300 cursor-default"
                style={{ color: GOLD }}
                onMouseEnter={e => (e.currentTarget.style.textShadow = `0 0 20px ${GOLD}88`)}
                onMouseLeave={e => (e.currentTarget.style.textShadow = 'none')}
              >Marketing</span>
              , and{' '}
              <span
                className="transition-all duration-300 cursor-default"
                style={{ color: GOLD }}
                onMouseEnter={e => (e.currentTarget.style.textShadow = `0 0 20px ${GOLD}88`)}
                onMouseLeave={e => (e.currentTarget.style.textShadow = 'none')}
              >Tour Operations</span>
              .
            </p>

            <p className="mt-6 text-base text-foreground/70 leading-relaxed">
              Based in Kathmandu, Nepal — I specialise in handling international clients, managing end-to-end bookings, and delivering seamless travel experiences across the tourism industry.
            </p>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <a
                href="/Abinas_Thakali_CV.pdf"
                download="Abinas_Thakali_CV.pdf"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 font-semibold transition-all duration-300 hover:scale-105"
                style={{ borderColor: GOLD, color: GOLD }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = GOLD;
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.boxShadow = `0 0 20px ${GOLD}66`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = GOLD;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </motion.div>
          </div>

          {/* Right – Photo with animated frame */}
          <motion.div
            className="relative flex-shrink-0 w-[280px] md:w-[300px]"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Gold offset rectangle behind */}
            <div
              className="absolute -top-4 -right-4 w-full h-full rounded-sm -z-10 transition-all duration-500"
              style={{ backgroundColor: GOLD }}
            />

            {/* Left vertical gold accent bar */}
            <div
              className="absolute top-0 -left-3 w-[6px] h-full rounded-sm"
              style={{ backgroundColor: GOLD }}
            />

            {/* Photo — greyscale lifts on hover */}
            <div
              className="relative overflow-hidden rounded-sm aspect-[3/4] cursor-pointer group"
            >
              <Image
                src="/aboutme.jpeg"
                alt="Abinas Thakali"
                fill
                className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                priority
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundColor: GOLD }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* ── Education ── */}
        <motion.div
          className="border-t border-border pt-20"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-bold mb-10">Education</h3>
          <div className="space-y-6">
            <div
              className="border-l-2 pl-6 group transition-all duration-300 hover:pl-8 rounded-r-lg hover:bg-card/50 py-4 -ml-px cursor-default"
              style={{ borderColor: GOLD }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                <h4 className="text-lg font-bold text-foreground group-hover:text-[#C8912A] transition-colors duration-300">
                  Bachelor of Travel &amp; Tourism Management (BTTM)
                </h4>
                <span className="text-sm text-muted-foreground whitespace-nowrap">2016 – 2020</span>
              </div>
              <p className="font-semibold text-sm uppercase tracking-wider mb-3" style={{ color: GOLD }}>
                Nepal College of Travel &amp; Tourism Management (NCTTM) · Kathmandu, Nepal
              </p>
              <ul className="text-foreground/75 text-sm leading-relaxed space-y-1 list-none">
                <li>→ Specialised in tourism planning, hospitality management, destination marketing and airline operations</li>
                <li>→ Developed core competencies in business communication, client management and tourism economics</li>
              </ul>
            </div>

            <div
              className="border-l-2 pl-6 group transition-all duration-300 hover:pl-8 rounded-r-lg hover:bg-card/50 py-4 -ml-px cursor-default"
              style={{ borderColor: GOLD }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                <h4 className="text-lg font-bold text-foreground group-hover:text-[#C8912A] transition-colors duration-300">
                  Higher Secondary Certificate (HSC) – Science
                </h4>
                <span className="text-sm text-muted-foreground whitespace-nowrap">2011 – 2014</span>
              </div>
              <p className="font-semibold text-sm uppercase tracking-wider" style={{ color: GOLD }}>
                Xavier Academy · Kathmandu, Nepal
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Experience ── */}
        <motion.div
          className="border-t border-border pt-20"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-bold mb-10">Experience</h3>
          <div className="space-y-10">
            {[
              {
                title: 'Senior Tour Operator',
                period: 'Mar 2025 – Present',
                company: 'Travel Expert Asia Nepal · Kathmandu, Nepal',
                bullets: [
                  'Manage end-to-end itineraries and bookings for international clients, coordinating with airlines, hotels, and local operators',
                  'Handle client inquiries and resolve service issues to ensure a consistent travel experience',
                  'Support day-to-day operations within a growing tourism startup team, contributing to process and service improvements',
                  'Liaise with local guides and partner agencies to confirm tour schedules and address last-minute changes',
                ],
              },
              {
                title: 'Correspondence and Marketing Officer',
                period: 'Nov 2020 – Dec 2024',
                company: 'Snow Leopard Trek · Kathmandu, Nepal',
                bullets: [
                  'Managed day-to-day correspondence with international clients via email, handling inquiries, booking confirmations, and follow-ups',
                  'Maintained communication with international clients and partner operators throughout the COVID-19 recovery period',
                  'Planned and executed marketing content across digital and social media channels to promote trekking and adventure tourism packages',
                  'Produced branded visual assets using Adobe Illustrator and Photoshop to support marketing campaigns',
                  'Coordinated with tour operators and guides to confirm itineraries and resolve scheduling and service issues',
                ],
              },
              {
                title: 'Industrial Trainee',
                period: 'Dec 2018 – Jun 2019',
                company: 'Putrajaya Marriott Hotel · Selangor, Malaysia',
                bullets: [
                  'Completed a 6-month international hospitality internship, rotating across Front Office, Food & Beverage, and Housekeeping departments',
                  'Gained hands-on experience in guest service standards, check-in/check-out procedures, and daily hotel operations at a 5-star international property',
                  'Developed strong customer service, communication, and teamwork skills in a multicultural hotel environment',
                ],
              },
            ].map((role, i) => (
              <div
                key={`${role.title}-${i}`}
                className="border-l-2 pl-6 group transition-all duration-300 hover:pl-8 rounded-r-lg hover:bg-card/50 py-4 -ml-px cursor-default"
                style={{ borderColor: GOLD }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                  <h4 className="text-lg font-bold text-foreground group-hover:text-[#C8912A] transition-colors duration-300">
                    {role.title}
                  </h4>
                  <span className="text-sm text-muted-foreground whitespace-nowrap">{role.period}</span>
                </div>
                <p className="font-semibold text-sm uppercase tracking-wider mb-3" style={{ color: GOLD }}>
                  {role.company}
                </p>
                <ul className="text-foreground/75 text-sm leading-relaxed space-y-1 list-none">
                  {role.bullets.map((b, j) => (
                    <li key={j}>→ {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Skills — Infinite Marquee ── */}
        <motion.div
          className="border-t border-border pt-20"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-bold mb-10">Skills</h3>
          <div className="relative overflow-hidden w-full">
            <div className="absolute left-0 top-0 h-full w-12 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, var(--background), transparent)' }} />
            <div className="absolute right-0 top-0 h-full w-12 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, var(--background), transparent)' }} />
            <div
              className="flex gap-4 py-2"
              style={{ animation: 'marquee 24s linear infinite', width: 'max-content' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.animationPlayState = 'paused')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.animationPlayState = 'running')}
            >
              {marqueeTools.map((tool, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card hover:border-[#C8912A] hover:shadow-[0_0_14px_#C8912A33] hover:scale-105 transition-all duration-300 cursor-default"
                >
                  <img src={tool.logo} alt={tool.name} className="w-7 h-7 object-contain flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground/80 whitespace-nowrap">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Let's Connect ── */}
        <motion.div
          className="border-t border-border pt-20 pb-20 text-center space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 className="text-3xl font-bold mb-4">Let&apos;s Connect</h2>
          </div>
          <div className="flex justify-center gap-8">
            {socialLinks.map((social, i) => {
              const Icon = social.icon
              return (
                <a
                  key={i}
                  href={social.href}
                  className="text-foreground/50 transition-all duration-300 hover:scale-125"
                  onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                  onMouseLeave={e => (e.currentTarget.style.color = '')}
                  aria-label={social.label}
                >
                  <Icon className="w-6 h-6" />
                </a>
              )
            })}
          </div>
        </motion.div>

      </motion.div>
    </section>
  )
}
