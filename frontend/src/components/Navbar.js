import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Doctors", path: "/doctors" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav
      data-testid="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav-scrolled" : "glass-nav"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" data-testid="nav-logo" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-trust flex items-center justify-center">
              <span className="text-white font-serif text-xl font-bold">S</span>
            </div>
            <div>
              <span className="font-serif text-trust text-lg sm:text-xl font-semibold tracking-tight">
                Santati
              </span>
              <span className="block text-[8px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.15em] uppercase text-trust/60 font-sans -mt-0.5">
                Fertility & Woman Care
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-${link.name.toLowerCase().replace(/\s/g, "-")}-link`}
                className={`text-sm font-sans font-medium transition-colors relative pb-1 ${
                  location.pathname === link.path
                    ? "text-trust tab-active"
                    : "text-gray-600 hover:text-trust"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+917471168310"
              data-testid="nav-book-appointment-btn"
              className="hidden md:flex items-center gap-2 bg-trust text-white rounded-full px-6 py-2.5 text-sm font-sans font-medium hover:bg-trust-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              Book Appointment
            </a>
            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-trust"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden mobile-menu-enter bg-white border-t border-stone-100 shadow-lg">
          <div className="px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`mobile-nav-${link.name.toLowerCase().replace(/\s/g, "-")}-link`}
                className={`block py-3 px-4 rounded-xl text-base font-sans font-medium transition-colors ${
                  location.pathname === link.path
                    ? "bg-trust/5 text-trust"
                    : "text-gray-600 hover:bg-stone-50 hover:text-trust"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+917471168310"
              data-testid="mobile-book-appointment-btn"
              className="flex items-center justify-center gap-2 mt-4 bg-trust text-white rounded-full px-6 py-3 text-base font-sans font-medium"
            >
              <Phone className="w-5 h-5" />
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
