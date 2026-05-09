import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap, Award } from 'lucide-react'

const TIMELINE = [
  {
    type: 'edu',
    title: 'Master of Computer Applications (MCA)',
    org: 'Techno India University',
    location: 'Kolkata, West Bengal',
    period: '2025 – Present',
    desc: 'Currently pursuing MCA with a focus on advanced AI/ML, software engineering, and system design.',
    skills: ['AI/ML', 'Software Engineering', 'System Design'],
  },
  {
    type: 'work',
    title: 'Computer Vision, Image Processing & VLM Intern',
    org: 'Indian Statistical Institute (ISI), Kolkata',
    location: 'Kolkata',
    period: '2024',
    desc: 'Worked under Electronics & Communication Science Unit on Computer Vision, Image Processing, Machine Learning, and Vision-Language Models. Conducted research on geometric transformation effects on CNNs and ViTs.',
    skills: ['Computer Vision', 'PyTorch', 'ViT', 'VLMs', 'Image Processing'],
  },
  {
    type: 'work',
    title: 'Python with Machine Learning Intern',
    org: 'Briztech Infosystems',
    location: 'Ranchi',
    period: '2023',
    desc: 'Hands-on internship focused on Python programming, data preprocessing, model training, and applying ML algorithms to real datasets.',
    skills: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'ML Algorithms'],
  },
  {
    type: 'work',
    title: 'Cyber Security Intern',
    org: 'Sai Coding Solution',
    location: 'Ranchi',
    period: '2023',
    desc: 'Exposure to cybersecurity fundamentals, ethical hacking concepts, network security, and vulnerability assessment tools.',
    skills: ['Cyber Security', 'Network Security', 'Ethical Hacking'],
  },
  {
    type: 'edu',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Ram Lakhan Singh Yadav College, Ranchi University',
    location: 'Ranchi, Jharkhand',
    period: '2021 – 2024',
    desc: 'Graduated with CGPA 7.92. Core coursework: Data Structures, Algorithms, OOP, DBMS, OS, Computer Networks, Machine Learning, and Computer Vision.',
    skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Machine Learning'],
  },
]

const typeConfig = {
  work: { icon: Briefcase,        color: 'text-accent',        bg: 'bg-accent/10',        dot: 'bg-accent',        label: 'Internship' },
  edu:  { icon: GraduationCap,    color: 'text-purple-400',    bg: 'bg-purple-500/10',    dot: 'bg-purple-400',    label: 'Education'  },
}

export default function Experience() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="relative bg-gray-950/30">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">// experience</span>
          <h2 className="section-title mt-2">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Education, internships, and research that shaped my skills.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Animated center line */}
          <motion.div
            className="absolute left-1/2 -translate-x-px top-0 w-px origin-top hidden md:block"
            style={{ background: 'linear-gradient(to bottom, transparent, #6C63FF 10%, #6C63FF 90%, transparent)' }}
            initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          >
            <div className="h-full" />
          </motion.div>
          {/* Set a fixed height for the line element to work */}
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-accent/15 hidden md:block" />

          <div className="space-y-8">
            {TIMELINE.map((item, i) => {
              const cfg = typeConfig[item.type]
              const Icon = cfg.icon
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={i}
                  initial={{ x: isLeft ? -60 : 60, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center gap-0 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <motion.div whileHover={{ scale: 1.02 }} className="flex-1 card p-6 group hover:border-accent/30 transition-all">
                    {/* Type badge */}
                    <span className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg mb-3 ${cfg.bg} ${cfg.color}`}>
                      <Icon size={12} />
                      {cfg.label}
                    </span>

                    <h3 className="font-bold text-base text-white group-hover:text-accent transition-colors leading-snug mb-1">
                      {item.title}
                    </h3>
                    <p className={`text-sm font-semibold mb-1 ${cfg.color}`}>{item.org}</p>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-mono text-gray-500 bg-gray-900 px-2.5 py-1 rounded-lg border border-gray-800">
                        {item.period}
                      </span>
                      <span className="text-xs text-gray-500">📍 {item.location}</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">{item.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map(s => (
                        <span key={s} className="text-xs px-2.5 py-1 bg-accent/10 text-accent rounded-lg font-mono border border-accent/10">
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Center dot */}
                  <motion.div
                    initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: i * 0.12 + 0.3, type: 'spring', stiffness: 300 }}
                    className={`hidden md:flex w-5 h-5 ${cfg.dot} rounded-full border-4 border-[#0D0D14] flex-shrink-0 shadow-lg z-10`}
                    style={{ boxShadow: `0 0 12px rgba(108,99,255,0.6)` }}
                  />

                  {/* Spacer */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
