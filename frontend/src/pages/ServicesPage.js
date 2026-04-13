import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Baby,
  Microscope,
  HeartPulse,
  Scan,
  Stethoscope,
  Scale,
  ArrowRight,
  Phone,
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const iconMap = {
  baby: Baby,
  microscope: Microscope,
  "heart-pulse": HeartPulse,
  scan: Scan,
  stethoscope: Stethoscope,
  scale: Scale,
};

const serviceImages = {
  ivf: "https://customer-assets.emergentagent.com/job_santati-fertility/artifacts/kp8zkjqd_In%20Vitro%20Fertilization%20%28IVF%29.jpg",
  icsi: "https://customer-assets.emergentagent.com/job_santati-fertility/artifacts/nk4e19rn_ICSI%20Treatment.jpg",
  iui: "https://customer-assets.emergentagent.com/job_santati-fertility/artifacts/4ww1uz0w_IUI%20%28Intrauterine%20Insemination%29.jpg",
  sonography: "https://customer-assets.emergentagent.com/job_santati-fertility/artifacts/99xy6sdm_Sonography.jpg",
  laparoscopy: "https://customer-assets.emergentagent.com/job_santati-fertility/artifacts/ptzhrrha_Laparoscopy.jpg",
  surrogacy: "https://customer-assets.emergentagent.com/job_santati-fertility/artifacts/3e0trot6_Legal%20Surrogacy%20Coordination.jpeg",
};

const colorCycles = [
  { bg: "bg-teal-light/50", icon: "text-teal-dark" },
  { bg: "bg-rose-light/40", icon: "text-rose-dark" },
  { bg: "bg-trust/5", icon: "text-trust" },
  { bg: "bg-teal-light/30", icon: "text-teal-dark" },
  { bg: "bg-rose-light/30", icon: "text-rose-dark" },
  { bg: "bg-trust/10", icon: "text-trust" },
];

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    axios.get(`${API}/services`).then((r) => setServices(r.data)).catch(console.error);
  }, []);

  return (
    <main data-testid="services-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
            Our Services
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl font-light text-trust mt-4 leading-[1.1]">
            Comprehensive Fertility
            <span className="block font-medium text-rose-dark">Solutions</span>
          </h1>
          <p className="font-sans text-gray-500 text-lg mt-6 max-w-2xl mx-auto">
            From initial diagnosis to advanced assisted reproductive technology, we offer a complete
            spectrum of fertility services with world-class infrastructure.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const IconComp = iconMap[service.icon] || HeartPulse;
              const colors = colorCycles[i % colorCycles.length];
              const isExpanded = expandedId === service.id;

              return (
                <div
                  key={service.id}
                  data-testid={`service-card-${service.id}`}
                  className="service-card bg-white rounded-3xl border border-stone-100 overflow-hidden flex flex-col"
                >
                  {serviceImages[service.id] && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={serviceImages[service.id]}
                        alt={service.name}
                        className="w-full h-full object-cover img-zoom"
                      />
                    </div>
                  )}
                  <div className="p-8 md:p-10 flex flex-col flex-1">
                    <div className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center mb-6`}>
                      <IconComp className={`w-7 h-7 ${colors.icon}`} />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-trust mb-3">
                      {service.name}
                    </h3>
                    <p className="font-sans text-gray-500 leading-relaxed mb-4 flex-1">
                      {isExpanded ? service.description : service.short}
                    </p>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : service.id)}
                      data-testid={`service-toggle-${service.id}`}
                      className="font-sans text-sm font-medium text-trust hover:text-trust-light transition-colors flex items-center gap-1 mt-auto"
                    >
                      {isExpanded ? "Show Less" : "Learn More"}
                      <ArrowRight className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Legal Surrogacy Spotlight */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-trust rounded-3xl p-10 md:p-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Scale className="w-8 h-8 text-teal" />
                  <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal font-sans">
                    Specialized Service
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white mb-4">
                  Legal Surrogacy Coordination
                </h2>
                <p className="font-sans text-white/70 leading-relaxed mb-6">
                  Navigating surrogacy in India requires careful legal and medical guidance. As a
                  2026 Legal ART Specialist, Dr. Shilpa provides end-to-end surrogacy coordination
                  fully compliant with the 2021 Surrogacy (Regulation) Act.
                </p>
                <p className="font-sans text-white/70 leading-relaxed mb-8">
                  From screening and matching to medical procedures and legal documentation, our team
                  handles every aspect with the highest ethical standards and complete confidentiality.
                </p>
                <a
                  href="tel:+917471168310"
                  data-testid="surrogacy-consult-btn"
                  className="bg-white text-trust rounded-full px-8 py-4 text-sm font-sans font-semibold hover:bg-rose-light transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Schedule Private Consultation
                </a>
              </div>
              <div className="space-y-6">
                {[
                  { title: "Altruistic Surrogacy Only", desc: "Fully compliant with the 2021 Act allowing only altruistic surrogacy for eligible Indian married couples." },
                  { title: "Complete Legal Support", desc: "Guidance through the National Surrogacy Board requirements, court processes, and documentation." },
                  { title: "Medical Excellence", desc: "State-of-the-art embryo transfer, surrogate health monitoring, and high-risk pregnancy management." },
                  { title: "Absolute Confidentiality", desc: "Every case is handled with the utmost discretion and privacy. Your journey remains between us." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 bg-teal/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-teal font-sans text-sm font-bold">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-white text-sm">{item.title}</h4>
                      <p className="font-sans text-white/60 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mb-4">
            Not Sure Which Treatment Is Right?
          </h2>
          <p className="font-sans text-gray-500 text-lg max-w-xl mx-auto mb-10">
            Dr. Shilpa believes in a step-wise approach. Let us help you find the most appropriate
            path to parenthood.
          </p>
          <a
            href="tel:+917471168310"
            data-testid="services-cta-btn"
            className="bg-trust text-white rounded-full px-10 py-4 text-sm font-sans font-semibold hover:bg-trust-light transition-colors inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Call for Free Guidance
          </a>
        </div>
      </section>
    </main>
  );
}
