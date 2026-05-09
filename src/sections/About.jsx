import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Brain, Code2, FlaskConical, Star } from 'lucide-react'

const STATS = [
  { icon: Code2,        value: 3,  suffix: '+', label: 'Projects Built'      },
  { icon: Brain,        value: 3,  suffix: '+', label: 'Internships Done'    },
  { icon: FlaskConical, value: 3,  suffix: '',  label: 'Certifications'      },
  { icon: Star,         value: 7,  suffix: '.92', label: 'BCA CGPA'          },
]

function AnimatedCount({ target, suffix, inView }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / 40
    const t = setInterval(() => {
      start += step
      if (start >= target) { setVal(target); clearInterval(t) }
      else setVal(Math.floor(start))
    }, 30)
    return () => clearInterval(t)
  }, [inView, target])
  return <span>{val}{suffix}</span>
}

/* 3-D tilt card */
function TiltCard({ children, className }) {
  const ref    = useRef(null)
  const rotX   = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 })
  const rotY   = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 })
  const onMove = e => {
    const r  = ref.current.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    rotY.set(((e.clientX - cx) / r.width)  *  14)
    rotX.set(((e.clientY - cy) / r.height) * -14)
  }
  const onLeave = () => { rotX.set(0); rotY.set(0) }
  return (
    <motion.div ref={ref} style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d', perspective: 800 }}
      onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
      {children}
    </motion.div>
  )
}

export default function About() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative overflow-hidden">
      {/* Decorative bg line */}
      <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent/10 to-transparent pointer-events-none" />

      <div className="section-container">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">

          {/* Tilt card side */}
          <motion.div
            initial={{ x: -60, opacity: 0 }} animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className="relative w-full aspect-square max-w-sm mx-auto cursor-pointer">
              {/* Frame */}
              <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl translate-x-5 translate-y-5" />
              <div className="absolute inset-0 border border-accent/10 rounded-2xl translate-x-2 translate-y-2" />
              {/* Card face */}
              <div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl flex flex-col items-center justify-center gap-4 overflow-hidden p-8">
                {/* Avatar placeholder */}
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-accent/40 to-purple-600/40 border border-accent/30 flex items-center justify-center text-5xl mb-2 shadow-xl shadow-accent/20">
                  🧠
                </div>
                <div className="text-center">
                  <p className="font-bold text-xl text-white">Tauqueer Ahmad</p>
                  <p className="text-accent font-mono text-sm mt-1">AI/ML Engineer</p>
                  <p className="text-gray-400 text-xs mt-1">Giridih, Jharkhand 📍</p>
                </div>
                {/* Shimmer */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none rounded-2xl" />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -bottom-4 -right-4 bg-gray-900 border border-gray-700 rounded-2xl px-4 py-2.5 shadow-xl"
              >
                <p className="text-xs text-gray-400 font-mono">currently doing</p>
                <p className="text-sm font-semibold text-accent">MCA @ TIU ✦</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                className="absolute -top-4 -left-4 bg-gray-900 border border-gray-700 rounded-2xl px-3 py-2 shadow-xl"
              >
                <p className="text-xs text-gray-400 font-mono">BCA CGPA</p>
                <p className="text-sm font-bold text-green-400">7.92 🎓</p>
              </motion.div>
            </TiltCard>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ x: 60, opacity: 0 }} animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-tag">// about me</span>
            <h2 className="section-title mt-2">
              Building the future<br />
              <span className="gradient-text">one model at a time</span>
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed mb-8">
              <p>
                I'm <span className="text-white font-medium">Tauqueer Ahmad</span>, an MCA student at{' '}
                <span className="text-accent font-medium">Techno India University</span>, with a strong passion
                for AI/ML, Computer Vision, and full-stack development.
              </p>
              <p>
                My journey spans from building responsive web apps with React to researching
                geometric transformations on CNN and Vision Transformer models. I've interned at the{' '}
                <span className="text-accent font-medium">Indian Statistical Institute, Kolkata</span>{' '}
                working on Computer Vision, Image Processing, and Vision-Language Models.
              </p>
              <p>
                I love solving real-world problems using Python, PyTorch, and modern deep learning — while
                also crafting clean UI with React and Tailwind. Quick learner, team player, always curious.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mb-8">
              {['Python', 'PyTorch', 'TensorFlow', 'React.js', 'Node.js', 'SQL'].map(t => (
                <span key={t} className="px-3 py-1.5 text-xs font-mono bg-accent/10 text-accent border border-accent/20 rounded-lg">
                  {t}
                </span>
              ))}
            </div>
            <a href="/resume.pdf" download className="btn-primary inline-flex">
              Download Resume ↓
            </a>
          </motion.div>
        </div>

        {/* Animated stats */}
        <motion.div
          initial={{ y: 40, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
        >
          {STATS.map(({ icon: Icon, value, suffix, label }) => (
            <motion.div key={label} whileHover={{ scale: 1.04 }}
              className="card p-6 text-center group hover:border-accent/40">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
                <Icon size={22} className="text-accent" />
              </div>
              <div className="text-3xl font-bold gradient-text mb-1">
                <AnimatedCount target={value} suffix={suffix} inView={inView} />
              </div>
              <div className="text-sm text-gray-400">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
