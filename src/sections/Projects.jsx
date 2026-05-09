import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const PROJECTS = [
  {
    title: 'Car Rental Website',
    desc: 'A responsive full-stack car rental platform with vehicle listings, booking inquiry workflows, and backend data handling for efficient rental management.',
    tags: ['React.js', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'RESTful APIs'],
    category: 'fullstack',
    github: 'https://github.com/TauqueerAhmad',
    live: null,
    gradient: 'from-blue-600/30 to-cyan-500/30',
    emoji: '🚗',
    highlight: 'Full Stack',
  },
  {
    title: 'CNN vs ViT: Geometric Transformation Study',
    desc: 'Research project comparing CNN and Vision Transformer models on rotated image datasets. Analysed accuracy, embeddings, and robustness under geometric transformations using t-SNE visualisation.',
    tags: ['Python', 'PyTorch', 'Torchvision', 'Scikit-learn', 'NumPy', 'Matplotlib', 't-SNE'],
    category: 'ai-ml',
    github: 'https://github.com/TauqueerAhmad',
    live: null,
    gradient: 'from-purple-600/30 to-pink-500/30',
    emoji: '🔬',
    highlight: 'Research / AI',
  },
  {
    title: 'Portfolio Website',
    desc: 'A fully responsive portfolio website to showcase projects, skills, and contact information. Built with a clean, modern interface optimised for desktop and mobile devices.',
    tags: ['Vite', 'React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    category: 'frontend',
    github: 'https://github.com/TauqueerAhmad',
    live: null,
    gradient: 'from-accent/30 to-emerald-500/30',
    emoji: '🎨',
    highlight: 'Frontend',
  },
]

const FILTERS = ['all', 'fullstack', 'ai-ml', 'frontend']

/* Spotlight card — mouse position glow */
function SpotlightCard({ project }) {
  const ref   = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const onMove = e => {
    const r = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - r.left)
    mouseY.set(e.clientY - r.top)
  }

  const bgGlow = useTransform(
    [mouseX, mouseY],
    ([x, y]) =>
      `radial-gradient(300px circle at ${x}px ${y}px, rgba(108,99,255,0.12), transparent 70%)`
  )

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="card relative overflow-hidden flex flex-col h-full"
    >
      {/* Spotlight glow */}
      <motion.div className="absolute inset-0 pointer-events-none z-0 rounded-2xl" style={{ background: bgGlow }} />

      <div className="relative z-10 p-6 flex flex-col h-full">
        {/* Header */}
        <div className={`w-full h-36 bg-gradient-to-br ${project.gradient} rounded-xl mb-5 flex items-center justify-center text-6xl border border-white/5 relative overflow-hidden`}>
          <span className="filter drop-shadow-lg">{project.emoji}</span>
          <span className="absolute top-3 right-3 text-xs font-mono px-2.5 py-1 bg-black/40 text-accent rounded-lg border border-accent/20">
            {project.highlight}
          </span>
        </div>

        <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors leading-snug">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-4">{project.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map(t => (
            <span key={t} className="text-xs px-2.5 py-1 bg-accent/10 text-accent rounded-lg font-mono border border-accent/10">
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 pt-4 border-t border-gray-800">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-accent transition-colors">
            <Github size={15} /> Source Code
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-accent transition-colors">
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter)

  return (
    <section id="projects" className="relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-tag">// projects</span>
          <h2 className="section-title mt-2">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            From research papers to real-world apps — here's what I've been working on.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-2 mb-12 flex-wrap"
        >
          {FILTERS.map(f => (
            <motion.button key={f} onClick={() => setFilter(f)} whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                filter === f
                  ? 'bg-accent text-white shadow-lg shadow-accent/30'
                  : 'bg-gray-900 text-gray-400 hover:text-accent border border-gray-800 hover:border-accent/30'
              }`}
            >
              {f === 'ai-ml' ? 'AI / ML' : f}
            </motion.button>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((project, i) => (
              <motion.div key={project.title} layout
                initial={{ scale: 0.88, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.88, opacity: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <SpotlightCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-12"
        >
          <a href="https://github.com/TauqueerAhmad" target="_blank" rel="noopener noreferrer"
            className="btn-outline inline-flex">
            <Github size={18} /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
