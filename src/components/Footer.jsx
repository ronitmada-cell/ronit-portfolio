import { Heart } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="site-container footer-inner">
        <span className="footer-credit">Designed &amp; Developed by <strong>Ronit Mada</strong> <Heart size={12} aria-label="with care" /></span>
        <span>© 2026 Ronit Mada. All Rights Reserved.</span>
      </div>
    </footer>
  )
}

export default Footer
