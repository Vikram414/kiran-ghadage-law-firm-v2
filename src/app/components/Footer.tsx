import { Link } from "react-router";
import {
  Scale,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-react";

export function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  const services = [
    { name: "Divorce Cases", path: "/services/divorce" },
    { name: "498A Cases", path: "/services/498a" },
    { name: "Domestic Violence", path: "/services/domestic-violence" },
    { name: "Maintenance 125", path: "/services/maintenance" },
    { name: "Bail Applications", path: "/services/bail" },
    { name: "Criminal Cases", path: "/services/criminal" },
  ];

  return (
    <footer className="bg-[#0B3C5D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#D4AF37] p-2 rounded-lg">
                <Scale className="w-6 h-6 text-[#0B3C5D]" />
              </div>
              <div>
                <div className="font-semibold">Advocate</div>
                <div className="text-[#D4AF37] font-bold text-sm">
                  Kiran Murlidhar Ghadage
                </div>
              </div>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Experienced legal advocate providing expert representation in
              family law, criminal cases, and civil matters in Pandharpur,
              Maharashtra.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-8 h-8 bg-[#D4AF37]/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B3C5D] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[#D4AF37]/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B3C5D] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[#D4AF37]/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B3C5D] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[#D4AF37]/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B3C5D] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@kiranghadage0565/featured"
                target="_blank"
                className="w-8 h-8 bg-[#D4AF37]/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B3C5D] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>

              {/* JustDial */}
              <a
                href="https://www.justdial.com/"
                target="_blank"
                className="w-8 h-8 bg-[#D4AF37]/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0B3C5D] transition-colors text-xs font-bold"
              >
                JD
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-white/80 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-white/80 text-sm">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span>
                  Flat No 202 B Wing Swpnpurti Apartment, Sangola Road,
                  Pandharpur, District Solapur-413304, Maharashtra, India
                </span>
              </li>
              <li className="flex gap-3 text-white/80 text-sm">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  +91 9422650565
                </a>
              </li>
              <li className="flex gap-3 text-white/80 text-sm">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a
                  href="mailto:advocate@kiranghadage.com"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  advocate@kiranghadage.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/60 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Advocate Kiran Murlidhar Ghadage.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
