import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle, Github, Linkedin } from 'lucide-react'

const INFO = [
  { icon: Mail,    label: 'Email',    value: 'ahmadtauqueer56@gmail.com',              href: 'mailto:ahmadtauqueer56@gmail.com' },
  { icon: Phone,   label: 'Phone',    value: '+91 7856894448',                         href: 'tel:+917856894448' },
  { icon: MapPin,  label: 'Location', value: 'Giridih, Jharkhand, India',              href: null },
  { icon: Github,  label: 'GitHub',   value: 'github.com/TauqueerAhmad',               href: 'https://github.com/TauqueerAhmad' },
  { icon: Linkedin,label: 'LinkedIn', value: 'linkedin.com/in/tauqueerahmad-03476a247',href: 'https://linkedin.com/in/tauqueerahmad-03476a247' },
]

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus(null), 5000)
      } else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const inputClass = `w-full px-4 py-3 bg-gray-900 border border-gray-800
    rounded-xl text-sm text-gray-200 placeholder-gray-600 outline-none
    focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all`

  return (
    <section id="contact" className="relative">
      {/* Glow blob */}
      <div className="glow-blob w-96 h-96 bg-accent bottom-0 right-0 opacity-10" />

      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">// contact</span>
          <h2 className="section-title mt-2">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Have a project, research collaboration, or job opportunity? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ x: -40, opacity: 0 }} animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="md:col-span-2 space-y-5"
          >
            <div>
              <h3 className="font-bold text-xl mb-2 text-white">Get in touch</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                I'm open to AI/ML opportunities, web development projects, and research collaborations.
                Response time is usually within 24 hours.
              </p>
            </div>

            {INFO.map(({ icon: Icon, label, value, href }) => (
              <motion.div key={label} whileHover={{ x: 4 }}
                className="flex items-center gap-4 group">
                <div className="w-11 h-11 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Icon size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono">{label}</p>
                  {href
                    ? <a href={href} target="_blank" rel="noopener noreferrer"
                        className="text-sm font-medium text-gray-300 hover:text-accent transition-colors break-all">
                        {value}
                      </a>
                    : <p className="text-sm font-medium text-gray-300">{value}</p>
                  }
                </div>
              </motion.div>
            ))}

            {/* Availability */}
            <motion.div whileHover={{ scale: 1.02 }} className="card p-4 flex items-center gap-3 border-green-500/20">
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-white">Open to Opportunities</p>
                <p className="text-xs text-gray-400">AI/ML roles &amp; Dev projects · Remote friendly</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ x: 40, opacity: 0 }} animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="md:col-span-3 card p-8 space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required
                  placeholder="Your name" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Email *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required
                  placeholder="your@email.com" className={inputClass} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Subject *</label>
              <input name="subject" value={form.subject} onChange={handleChange} required
                placeholder="AI/ML collaboration, job opportunity…" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Message *</label>
              <textarea name="message" value={form.message} onChange={handleChange} required
                rows={5} placeholder="Tell me about your project or idea…"
                className={inputClass + ' resize-none'} />
            </div>

            {status === 'success' && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-green-400 text-sm bg-green-900/20 border border-green-500/20 rounded-xl px-4 py-3">
                <CheckCircle size={16} /> Message sent! I'll get back to you soon.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm bg-red-900/20 border border-red-500/20 rounded-xl px-4 py-3">
                <AlertCircle size={16} /> Something went wrong. Email me directly at ahmadtauqueer56@gmail.com
              </motion.div>
            )}

            <motion.button type="submit" disabled={status === 'loading'}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
              {status === 'loading'
                ? <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending…
                  </span>
                : <span className="flex items-center gap-2"><Send size={16} /> Send Message</span>
              }
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
