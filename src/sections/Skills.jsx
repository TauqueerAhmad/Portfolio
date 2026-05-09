import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    emoji: '💻',
    skills: [
      { name: 'Python',      level: 90 },
      { name: 'Java',        level: 75 },
      { name: 'C',           level: 70 },
      { name: 'SQL',         level: 80 },
      { name: 'JavaScript',  level: 78 },
    ],
  },
  {
    title: 'AI / ML & CV',
    emoji: '🧠',
    skills: [
      { name: 'Machine Learning',  level: 85 },
      { name: 'Deep Learning',     level: 82 },
      { name: 'Computer Vision',   level: 80 },
      { name: 'PyTorch',           level: 78 },
      { name: 'TensorFlow',        level: 75 },
    ],
  },
  {
    title: 'Web & Tools',
    emoji: '🌐',
    skills: [
      { name: 'React.js',    level: 82 },
      { name: 'HTML / CSS',  level: 88 },
      { name: 'Bootstrap',   level: 80 },
      { name: 'Git & GitHub',level: 85 },
      { name: 'MySQL',       level: 78 },
    ],
  },
]

const LIBRARIES = [
  'NumPy', 'Pandas', 'Scikit-learn', 'PyTorch', 'TensorFlow',
  'Torchvision', 'Matplotlib', 't-SNE', 'OpenCV', 'React.js',
  'Bootstrap', 'PHP', 'MySQL', 'Git', 'VS Code',
  'Google Colab', 'Jupyter', 'RESTful APIs',
]

function SkillBar({ name, level, delay, inView }) {
  return (
    <div className="mb-4 group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{name}</span>
        <motion.span
          className="text-sm font-mono text-accent"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #6C63FF, #a855f7, #ec4899)' }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.3, delay, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="relative bg-gray-950/30">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">// skills</span>
          <h2 className="section-title mt-2">
            My <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            From training deep learning models to building full-stack web apps — here's what I work with.
          </p>
        </motion.div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ y: 50, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: ci * 0.15 }}
              whileHover={{ y: -4 }}
              className="card p-6 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">{cat.emoji}</span>
                <h3 className="font-semibold text-accent text-sm font-mono uppercase tracking-widest">
                  {cat.title}
                </h3>
              </div>
              {cat.skills.map((sk, si) => (
                <SkillBar key={sk.name} {...sk} delay={ci * 0.15 + si * 0.08 + 0.3} inView={inView} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Certifications highlight */}
        <motion.div
          initial={{ y: 30, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.55 }}
          className="grid md:grid-cols-3 gap-4 mb-16"
        >
          {[
            { title: 'Python with Machine Learning', org: 'Briztech Infosystems', emoji: '🐍' },
            { title: 'Cyber Security',               org: 'Sai Coding Solution',  emoji: '🔐' },
            { title: 'Computer Vision',              org: 'ISI Kolkata',          emoji: '👁️'  },
          ].map((cert) => (
            <motion.div key={cert.title} whileHover={{ scale: 1.03 }}
              className="card p-5 flex items-center gap-4 border-accent/20">
              <div className="text-3xl">{cert.emoji}</div>
              <div>
                <p className="font-semibold text-sm text-white">{cert.title}</p>
                <p className="text-xs text-gray-400 font-mono mt-0.5">{cert.org}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scrolling tech pill marquee */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0D0D14] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0D0D14] to-transparent z-10" />
          <div className="flex gap-3" style={{ animation: 'marquee 22s linear infinite' }}>
            {[...LIBRARIES, ...LIBRARIES].map((lib, i) => (
              <span key={i}
                className="flex-shrink-0 px-4 py-2 bg-gray-900 border border-gray-800 rounded-full text-sm font-medium text-gray-400 hover:border-accent hover:text-accent transition-colors cursor-default whitespace-nowrap"
              >
                {lib}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>
    </section>
  )
}
