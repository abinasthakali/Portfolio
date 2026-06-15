import { Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              AT
            </div>
            <p className="text-muted-foreground">
              Tourism professional in client correspondence, marketing & tour operations
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-muted-foreground hover:text-accent transition">
                  About
                </a>
              </li>
              <li>
                <a href="#experience" className="text-muted-foreground hover:text-accent transition">
                  Experience
                </a>
              </li>
              <li>
                <a href="#skills" className="text-muted-foreground hover:text-accent transition">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-accent transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="space-y-3">
              <a
                href="mailto:abinasthakali777@gmail.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
              <a
                href="https://www.abinasthakali.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition"
              >
                <ExternalLink className="w-4 h-4" />
                Portfolio Website
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-muted-foreground text-sm">
            <p>
              © {currentYear} Abinas Thakali. All rights reserved.
            </p>
            <p>
              Designed & built with creativity
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
