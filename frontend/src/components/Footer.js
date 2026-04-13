import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="main-footer" className="bg-trust text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white font-serif text-xl font-bold">S</span>
              </div>
              <div>
                <span className="font-serif text-xl font-semibold">Santati</span>
                <span className="block text-[10px] tracking-[0.15em] uppercase text-white/60 font-sans -mt-0.5">
                  Fertility & Woman Care
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed font-sans">
              Raipur's leading IVF & fertility center. Ethical, step-wise treatment
              with world-class technology and compassionate care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-5 text-white/90">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Our Doctors", path: "/doctors" },
                { name: "Services", path: "/services" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 hover:text-white text-sm font-sans transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-5 text-white/90">
              Our Services
            </h4>
            <ul className="space-y-3">
              {["IVF Treatment", "ICSI", "IUI", "3D Sonography", "Laparoscopy", "Legal Surrogacy"].map(
                (s) => (
                  <li key={s}>
                    <Link
                      to="/services"
                      className="text-white/70 hover:text-white text-sm font-sans transition-colors"
                    >
                      {s}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-wider mb-5 text-white/90">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-rose shrink-0" />
                <span className="text-white/70 text-sm font-sans">
                  Bharat Mata Chowk, Opposite State Guest House, Shankar Nagar, Raipur 492001
                </span>
              </li>
              <li>
                <a href="tel:+917471168310" className="flex items-center gap-3 text-white/70 hover:text-white text-sm font-sans transition-colors">
                  <Phone className="w-4 h-4 text-rose shrink-0" />
                  +91 74711 68310
                </a>
              </li>
              <li>
                <a href="mailto:Himanshudodani77@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-white text-sm font-sans transition-colors">
                  <Mail className="w-4 h-4 text-rose shrink-0" />
                  Himanshudodani77@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-rose shrink-0" />
                <span className="text-white/70 text-sm font-sans">
                  Shankar Nagar: 24/7
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs font-sans">
            &copy; {new Date().getFullYear()} Santati Fertility Woman Care & Sonography Center. All rights reserved.
          </p>
          <p className="text-white/50 text-xs font-sans">
            Best IVF Center Raipur | Dr. Shilpa Pawar Chaurasia | Infertility Specialist in Chhattisgarh
          </p>
        </div>
      </div>
    </footer>
  );
}
