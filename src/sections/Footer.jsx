import { Github, Linkedin, Mail, Phone, Code2, Heart, ArrowUp } from 'lucide-react'
import { Link } from 'react-scroll'
import { motion } from 'framer-motion'

const SOCIALS = [
  { icon: Github,   href: 'https://github.com/TauqueerAhmad',                label: 'GitHub'   },
  { icon: Linkedin, href: 'https://linkedin.com/in/tauqueerahmad-03476a247', label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:ahmadtauqueer56@gmail.com',                label: 'Email'    },
  { icon: Phone,    href: 'tel:+917856894448',                               label: 'Phone'    },
]

const NAV = [
  { label: 'About',      to: 'about'      },
  { label: 'Skills',     to: 'skills'     },
  { label: 'Projects',   to: 'projects'   },
  { label: 'Experience', to: 'experience' },
  { label: 'Contact',    to: 'contact'    },
]

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950/50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/30">
              <Code2 size={16} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-white">Tauqueer <span className="text-accent">Ahmad</span></p>
              <p className="text-xs text-gray-500 font-mono">AI/ML &amp; Full Stack Dev</p>
            </div>
          </div>

          {/* Nav */}
          <div className="flex gap-5 flex-wrap justify-center">
            {NAV.map(n => (
              <Link key={n.to} to={n.to} smooth duration={600} offset={-64}
                className="text-sm text-gray-400 hover:text-accent transition-colors cursor-pointer">
                {n.label}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-xl border border-gray-800 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/50 transition-all">
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8 pt-8 border-t border-gray-800">
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            Built with <Heart size={13} className="text-red-400 fill-red-400" /> by Tauqueer Ahmad
            &nbsp;·&nbsp; © {new Date().getFullYear()}
          </p>
          <p className="text-xs text-gray-600 font-mono">React · Vite · Tailwind · Framer Motion</p>

          {/* Back to top */}
          <Link to="hero" smooth duration={800}>
            <motion.button whileHover={{ scale: 1.1, y: -2 }}
              className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent hover:bg-accent/20 transition-colors">
              <ArrowUp size={16} />
            </motion.button>
          </Link>
        </div>
      </div>
    </footer>
  )
}
