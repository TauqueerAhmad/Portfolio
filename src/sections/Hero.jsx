import { useEffect, useState, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Link } from 'react-scroll'
import { Github, Linkedin, Mail, Phone, ArrowDown, Sparkles } from 'lucide-react'

const ROLES = [
  'AI/ML Engineer',
  'Software Developer',
  'Web Developer',
  'Computer Vision Engineer',
  'Deep Learning Enthusiast',
]

const SOCIALS = [
  { icon: Github,   href: 'https://github.com/TauqueerAhmad',                label: 'GitHub'   },
  { icon: Linkedin, href: 'https://linkedin.com/in/tauqueerahmad-03476a247', label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:ahmadtauqueer56@gmail.com',                label: 'Email'    },
  { icon: Phone,    href: 'tel:+917856894448',                               label: 'Phone'    },
]

function useTypewriter(words, speed = 75, pause = 2000) {
  const [text, setText]         = useState('')
  const [wordIdx, setWordIdx]   = useState(0)
  const [charIdx, setCharIdx]   = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIdx]
    let t
    if (!deleting && charIdx < word.length)        t = setTimeout(() => setCharIdx(c => c + 1), speed)
    else if (!deleting && charIdx === word.length)  t = setTimeout(() => setDeleting(true), pause)
    else if (deleting && charIdx > 0)              t = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    else { setDeleting(false); setWordIdx(w => (w + 1) % words.length) }
    setText(word.substring(0, charIdx))
    return () => clearTimeout(t)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return text
}

function ParticleCanvas() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    let W = canvas.width  = window.innerWidth
    let H = canvas.height = window.innerHeight
    let mouse = { x: W / 2, y: H / 2 }

    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    const onMove   = e  => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMove)

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5, alpha: Math.random() * 0.5 + 0.1,
    }))

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => {
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) { p.vx += (dx / dist) * 0.3; p.vy += (dy / dist) * 0.3 }
        p.vx *= 0.98; p.vy *= 0.98
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(108,99,255,${p.alpha})`; ctx.fill()
      })
      particles.forEach((a, i) => particles.slice(i + 1).forEach(b => {
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx*dx+dy*dy)
        if (d < 100) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(108,99,255,${0.12*(1-d/100)})`
          ctx.lineWidth = 0.5; ctx.stroke()
        }
      }))
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
}

function MagneticBtn({ children, className, as: Tag = 'button', ...props }) {
  const ref = useRef(null)
  const x   = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y   = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const onMove  = e => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width  / 2)) * 0.35)
    y.set((e.clientY - (r.top  + r.height / 2)) * 0.35)
  }
  const onLeave = () => { x.set(0); y.set(0) }
  return (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      <Tag className={className} {...props}>{children}</Tag>
    </motion.div>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { y: 50, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const role = useTypewriter(ROLES)

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <ParticleCanvas />

      <div className="glow-blob w-[500px] h-[500px] bg-accent    top-[-100px]  left-[-200px]" style={{ animationDelay: '0s' }} />
      <div className="glow-blob w-96        h-96        bg-purple-600 bottom-0     right-[-100px]" style={{ animationDelay: '3s' }} />
      <div className="glow-blob w-64        h-64        bg-pink-500   top-1/2      left-1/2"     style={{ animationDelay: '1.5s' }} />
      <div className="noise-overlay" />
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle,#6C63FF 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

      <div className="section-container relative z-10 pt-24">
        <div className="max-w-4xl">
          <motion.div {...fadeUp(0.1)}>
            <span className="section-tag">
              <Sparkles size={13} />
              Open to AI/ML &amp; Dev Opportunities
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-1" />
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.2)} className="text-lg text-gray-400 font-mono mb-2 mt-3">
            Hi there 👋 I'm
          </motion.p>

          {/* Letter-by-letter name reveal */}
          <motion.h1
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.055 } } }}
            className="text-6xl md:text-8xl font-extrabold tracking-tight mb-4 leading-none"
          >
            {'Tauqueer'.split('').map((ch, i) => (
              <motion.span key={i} className="inline-block"
                variants={{ hidden: { y: 70, opacity: 0, rotateX: -90 }, visible: { y: 0, opacity: 1, rotateX: 0 } }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >{ch}</motion.span>
            ))}
            {'\u00A0'}
            <span className="gradient-text">
              {'Ahmad'.split('').map((ch, i) => (
                <motion.span key={i} className="inline-block"
                  variants={{ hidden: { y: 70, opacity: 0, rotateX: -90 }, visible: { y: 0, opacity: 1, rotateX: 0 } }}
                  transition={{ duration: 0.5, delay: 0.45 + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
                >{ch}</motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.div {...fadeUp(0.55)} className="flex items-center gap-3 mb-6 h-12">
            <span className="text-2xl md:text-3xl font-semibold text-gray-300">{role}</span>
            <span className="typewriter-cursor h-8" />
          </motion.div>

          <motion.p {...fadeUp(0.65)} className="text-gray-400 text-lg max-w-2xl leading-relaxed mb-10">
            MCA student passionate about{' '}
            <span className="text-accent font-medium">AI/ML &amp; Computer Vision</span>.
            I build intelligent systems and full-stack web apps — from training deep learning models
            to shipping production-ready React applications. Currently at{' '}
            <span className="text-accent font-medium">Techno India University</span>.
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="flex flex-wrap items-center gap-4 mb-14">
            <Link to="projects" smooth duration={700} offset={-64}>
              <MagneticBtn className="btn-primary text-base px-8 py-3.5">View My Work →</MagneticBtn>
            </Link>
            <Link to="contact" smooth duration={700} offset={-64}>
              <MagneticBtn className="btn-outline text-base px-8 py-3.5">Let's Connect</MagneticBtn>
            </Link>
          </motion.div>

          <motion.div {...fadeUp(0.9)} className="flex items-center gap-2">
            <span className="text-sm text-gray-500 mr-2 font-mono">find me @</span>
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer"
                aria-label={label} whileHover={{ scale: 1.2, rotate: 8 }} whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl border border-gray-800 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent hover:bg-accent/10 transition-colors"
              ><Icon size={18} /></motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
