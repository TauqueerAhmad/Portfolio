import { useState, useEffect, useRef } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import './index.css'

export default function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const cursorDot = useRef(null)
  const cursorRing = useRef(null)

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const progress = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Custom cursor
  useEffect(() => {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0
    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (cursorDot.current) {
        cursorDot.current.style.left = mouseX + 'px'
        cursorDot.current.style.top = mouseY + 'px'
      }
    }
    const animate = () => {
      ringX += (mouseX - ringX) * 0.1
      ringY += (mouseY - ringY) * 0.1
      if (cursorRing.current) {
        cursorRing.current.style.left = ringX + 'px'
        cursorRing.current.style.top = ringY + 'px'
      }
      requestAnimationFrame(animate)
    }
    window.addEventListener('mousemove', onMove)
    animate()
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <BrowserRouter>
      {/* Custom cursor */}
      <div ref={cursorDot} className="cursor-dot hidden md:block" />
      <div ref={cursorRing} className="cursor-ring hidden md:block" />

      {/* Scroll progress */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <div className="relative overflow-x-hidden">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
