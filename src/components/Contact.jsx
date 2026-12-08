import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'

const contactItems = [
  { label: 'Email', value: 'ronitmada@gmail.com', href: 'mailto:ronitmada@gmail.com', icon: Mail },
  { label: 'LinkedIn', value: 'Connect with me', href: 'https://www.linkedin.com/in/ronit-mada-a3a8a73a6', icon: () => <SocialIcon network="linkedin" size={17} />, external: true },
  { label: 'GitHub', value: 'Explore my profile', href: 'https://github.com/ronitmada-cell', icon: () => <SocialIcon network="github" size={17} />, external: true },
]

function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
    window.location.href = `mailto:ronitmada@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="section" id="contact">
      <motion.div
        className="site-container contact-grid"
        initial={{ opacity: 0, y: 17 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <span className="section-kicker">Have something in mind?</span>
          <h2 className="section-heading">Let&apos;s Connect &amp; Create Something Meaningful.</h2>
          <p className="contact-intro">
            Always happy to connect, talk data, and explore opportunities to learn and build
            something useful together.
          </p>
          <div className="contact-links">
            {contactItems.map((item) => {
              const Icon = item.icon
              return (
                <a
                  className="contact-link"
                  href={item.href}
                  key={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                >
                  <span className="contact-link-icon"><Icon size={17} aria-hidden="true" /></span>
                  <span>
                    <span className="contact-link-label">{item.label}</span>
                    <span className="contact-link-value">{item.value}</span>
                  </span>
                </a>
              )
            })}
          </div>
          <span className="contact-phone"><MapPin size={13} aria-hidden="true" /> Surat, Gujarat, India <span aria-hidden="true">·</span> <Phone size={12} aria-hidden="true" /> +91 7621017281</span>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3 className="form-title">Send me a message</h3>
          <div className="form-row">
            <label className="form-field">
              <span className="form-label">Your name</span>
              <input className="form-input" type="text" name="name" placeholder="Jane Smith" autoComplete="name" required />
            </label>
            <label className="form-field">
              <span className="form-label">Your email</span>
              <input className="form-input" type="email" name="email" placeholder="jane@example.com" autoComplete="email" required />
            </label>
          </div>
          <label className="form-field">
            <span className="form-label">Message</span>
            <textarea className="form-input form-textarea" name="message" placeholder="What would you like to talk about?" required />
          </label>
          <button type="submit" className="button-primary form-submit">
            Open in your email app <Send size={14} aria-hidden="true" />
          </button>
          <span className="contact-phone"><Mail size={12} aria-hidden="true" /> Your email app will open with your message ready to send.</span>
        </form>
      </motion.div>
    </section>
  )
}

export default Contact
