import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Star,
  ArrowRight,
  Shield,
  Wind,
  FlaskConical,
  Scale,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Award,
  Users,
  Clock,
  Quote,
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const HERO_IMG = "https://images.unsplash.com/photo-1582486226005-9aaa3daed1a7?q=80&w=2000";

const whyChoose = [
  {
    icon: Wind,
    title: "NASA-Grade Air Filtration",
    desc: "Aeroside filtration system maintains Class 100 cleanroom standards in our IVF lab, ensuring the purest environment for embryo culture.",
    color: "bg-teal-light",
    iconColor: "text-teal-dark",
  },
  {
    icon: FlaskConical,
    title: "Japanese Triple Gas Incubators",
    desc: "Precision-controlled incubators replicating the exact conditions of the human body for optimal embryo development.",
    color: "bg-rose-light/50",
    iconColor: "text-rose-dark",
  },
  {
    icon: Scale,
    title: "2026 Legal ART Specialist",
    desc: "Fully compliant with the 2021 Surrogacy and ART Regulation Acts. Licensed and registered for all assisted reproductive procedures.",
    color: "bg-trust/5",
    iconColor: "text-trust",
  },
  {
    icon: Shield,
    title: "Ethical Step-Wise Approach",
    desc: "We believe in starting with simple medical management before advancing to complex procedures. Your well-being comes first.",
    color: "bg-teal-light/50",
    iconColor: "text-teal-dark",
  },
];

export default function HomePage() {
  const [reviews, setReviews] = useState([]);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    axios.get(`${API}/reviews`).then((r) => setReviews(r.data)).catch(console.error);
  }, []);

  const nextReview = () => setCurrentReview((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <main data-testid="home-page">
      {/* Hero Section */}
      <section data-testid="hero-section" className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Happy family with newborn"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-40">
          <div className="max-w-2xl">
            <span className="inline-block uppercase tracking-[0.2em] text-xs font-bold text-teal font-sans mb-6 opacity-0 animate-fade-in-up">
              Vasudhaiva Kutumbakam
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-white leading-[1.1] mb-6 opacity-0 animate-fade-in-up stagger-1">
              Where Every Family's
              <span className="block text-rose-light font-medium">Dream Begins</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-sans leading-relaxed mb-10 max-w-lg opacity-0 animate-fade-in-up stagger-2">
              Ethical, step-wise fertility treatment by Raipur's most trusted IVF specialist.
              Starting with simple care before advanced procedures.
            </p>
            <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up stagger-3">
              <a
                href="tel:+917471168310"
                data-testid="hero-book-appointment-btn"
                className="bg-white text-trust rounded-full px-8 py-4 text-sm font-sans font-semibold hover:bg-rose-light hover:text-trust transition-colors inline-flex items-center gap-2"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/services"
                data-testid="hero-explore-services-btn"
                className="border-2 border-white/30 text-white rounded-full px-8 py-4 text-sm font-sans font-semibold hover:bg-white/10 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Ribbon */}
      <section data-testid="stats-section" className="stats-ribbon py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: Award, value: "80%", label: "Success Rate" },
              { icon: Clock, value: "14+", label: "Years Experience" },
              { icon: MapPin, value: "3", label: "Locations in Raipur" },
              { icon: Users, value: "10,000+", label: "Happy Families" },
            ].map((stat, i) => (
              <div key={i} className="text-center" data-testid={`stat-${i}`}>
                <stat.icon className="w-6 h-6 text-teal mx-auto mb-3" />
                <div className="font-serif text-4xl md:text-5xl font-medium text-white mb-1">
                  {stat.value}
                </div>
                <div className="font-sans text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Santati */}
      <section data-testid="why-choose-section" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
              Why Choose Santati
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mt-4">
              Technology Meets Compassion
            </h2>
            <p className="font-sans text-gray-500 text-lg mt-4 max-w-2xl mx-auto">
              World-class infrastructure combined with deeply personal care to give you the best chance at parenthood.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChoose.map((item, i) => (
              <div
                key={i}
                data-testid={`why-choose-card-${i}`}
                className="service-card bg-white rounded-3xl border border-stone-100 p-8 md:p-10 hover:shadow-lg transition-all"
              >
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <item.icon className={`w-7 h-7 ${item.iconColor}`} />
                </div>
                <h3 className="font-serif text-2xl font-medium text-trust mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section data-testid="reviews-section" className="py-24 md:py-32 review-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
              Patient Stories
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mt-4">
              Trusted by Families
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="font-sans text-gray-600 text-sm">4.9/5 from 218+ reviews</span>
            </div>
          </div>

          {reviews.length > 0 && (
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 md:p-12 relative">
                <Quote className="w-10 h-10 text-rose-light/50 absolute top-8 left-8" />
                <div className="pt-8">
                  <p className="font-sans text-gray-600 text-lg leading-relaxed mb-8">
                    "{reviews[currentReview]?.text}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-sans font-semibold text-trust">
                        {reviews[currentReview]?.name}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex">
                          {Array.from({ length: Math.floor(reviews[currentReview]?.rating || 5) }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                        <span className="text-xs text-gray-400 font-sans">
                          via {reviews[currentReview]?.source}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={prevReview}
                        data-testid="review-prev-btn"
                        className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5 text-trust" />
                      </button>
                      <button
                        onClick={nextReview}
                        data-testid="review-next-btn"
                        className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5 text-trust" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentReview(i)}
                    data-testid={`review-dot-${i}`}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentReview ? "bg-trust w-6" : "bg-stone-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 md:py-24 bg-trust">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="font-sans text-white/70 text-lg max-w-xl mx-auto mb-10">
            Take the first step towards parenthood. Schedule a consultation with Dr. Shilpa today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+917471168310"
              data-testid="cta-call-btn"
              className="bg-white text-trust rounded-full px-10 py-4 text-sm font-sans font-semibold hover:bg-rose-light transition-colors inline-flex items-center gap-2"
            >
              Call Now: +91 74711 68310
            </a>
            <a
              href="https://wa.me/917471168310"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-whatsapp-btn"
              className="border-2 border-white/30 text-white rounded-full px-10 py-4 text-sm font-sans font-semibold hover:bg-white/10 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
