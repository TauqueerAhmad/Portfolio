import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { Moon, Sun, Menu, X, Cpu } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'About',      to: 'about'      },
  { label: 'Skills',     to: 'skills'     },
  { label: 'Projects',   to: 'projects'   },
  { label: 'Experience', to: 'experience' },
  { label: 'Contact',    to: 'contact'    },
]

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D0D14]/90 backdrop-blur-xl border-b border-gray-800/60 shadow-xl shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="hero" smooth duration={500} className="flex items-center gap-2 cursor-pointer group">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/30"
          >
            <Cpu size={17} className="text-white" />
          </motion.div>
          <span className="font-bold text-lg tracking-tight text-white">
            T<span className="text-accent">.</span>Ahmad
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} smooth duration={600} offset={-64}
              className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-accent rounded-lg hover:bg-accent/5 transition-all cursor-pointer"
              activeClass="text-accent bg-accent/10" spy
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-accent hover:bg-accent/10 transition-all"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            href="/resume.pdf" download
            className="hidden md:flex btn-primary text-sm py-2 px-4"
          >
            Resume ↓
          </motion.a>

          <button onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:bg-accent/10 transition-all"
            aria-label="Menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={menuOpen ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0D0D14]/95 backdrop-blur-xl border-b border-gray-800/60"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(link => (
                <Link key={link.to} to={link.to} smooth duration={600} offset={-64}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-gray-400 hover:text-accent hover:bg-accent/5 rounded-xl transition-all cursor-pointer"
                >
                  {link.label}
                </Link>
              ))}
              <a href="/resume.pdf" download className="btn-primary mt-3 justify-center text-sm">
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
