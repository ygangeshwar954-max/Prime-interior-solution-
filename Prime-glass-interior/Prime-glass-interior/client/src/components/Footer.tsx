import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-display font-bold tracking-wider text-white">
              PRIME <span className="text-primary">GLASS</span>
            </h2>
            <p className="text-white/60 leading-relaxed max-w-xs">
              Elevating spaces with premium glass interiors and architectural accessories. Quality, durability, and elegance in every detail.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-white/60 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-white/60 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-white/60 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <div className="space-y-3">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-start text-white/60 hover:text-primary transition-colors">
                <MapPin className="w-5 h-5 mr-3 mt-1 shrink-0 text-primary" />
                <span>Haffad Road, Cheeka,<br />Haryana 136034</span>
              </a>
              <a href="tel:9466664819" className="flex items-center text-white/60 hover:text-primary transition-colors">
                <Phone className="w-5 h-5 mr-3 shrink-0 text-primary" />
                <span>+91 94666 64819</span>
              </a>
              <a href="mailto:info@primeglass.com" className="flex items-center text-white/60 hover:text-primary transition-colors">
                <Mail className="w-5 h-5 mr-3 shrink-0 text-primary" />
                <span>info@primeglass.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-white/30 text-sm">
          <p>© {new Date().getFullYear()} Prime Glass Interior & Accessories. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
