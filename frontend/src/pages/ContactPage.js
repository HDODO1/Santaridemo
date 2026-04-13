import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Accessibility,
  Car,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const locations = [
  {
    id: "shankar-nagar",
    name: "Shankar Nagar",
    badge: "24/7",
    address: "Opposite State Guest House, Bharat Mata Chowk, Shankar Nagar, Raipur, Chhattisgarh 492007",
    hours: "Open 24 Hours, 7 Days a Week",
    phone: "+917471168310",
    wheelchair: true,
    parking: true,
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.9!2d81.63!3d21.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sShankar+Nagar+Raipur!5e0!3m2!1sen!2sin!4v1",
  },
  {
    id: "raipura",
    name: "Raipura",
    badge: null,
    address: "Near Main Road, Raipura, Raipur, Chhattisgarh 492001",
    hours: "Mon - Sat: 9:00 AM - 8:00 PM",
    phone: "+917471168310",
    wheelchair: true,
    parking: true,
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.9!2d81.64!3d21.24!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRaipura+Raipur!5e0!3m2!1sen!2sin!4v1",
  },
  {
    id: "civil-lines",
    name: "Civil Lines",
    badge: null,
    address: "Near State Guest House, Civil Lines, Raipur, Chhattisgarh 492001",
    hours: "Mon - Sat: 10:00 AM - 7:00 PM",
    phone: "+917471168310",
    wheelchair: true,
    parking: false,
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.9!2d81.63!3d21.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCivil+Lines+Raipur!5e0!3m2!1sen!2sin!4v1",
  },
];

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState("shankar-nagar");

  return (
    <main data-testid="contact-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
            Get in Touch
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl font-light text-trust mt-4 leading-[1.1]">
            We're Here
            <span className="block font-medium text-rose-dark">For You</span>
          </h1>
          <p className="font-sans text-gray-500 text-lg mt-6 max-w-2xl mx-auto">
            Three convenient locations across Raipur. Reach us anytime via phone, WhatsApp, or email.
          </p>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phone */}
            <a
              href="tel:+917471168310"
              data-testid="contact-phone-card"
              className="service-card bg-trust rounded-3xl p-8 text-center group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-white/30 transition-colors">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-serif text-xl font-medium text-white mb-2">Call Us</h3>
              <p className="font-sans text-white/80 text-lg">+91 74711 68310</p>
              <p className="font-sans text-white/50 text-xs mt-2">Tap to call directly</p>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/917471168310"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp-card"
              className="service-card bg-[#25D366] rounded-3xl p-8 text-center group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-white/30 transition-colors">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-serif text-xl font-medium text-white mb-2">WhatsApp</h3>
              <p className="font-sans text-white/80 text-lg">+91 74711 68310</p>
              <p className="font-sans text-white/50 text-xs mt-2">Quick response guaranteed</p>
            </a>

            {/* Email */}
            <a
              href="mailto:Himanshudodani77@gmail.com"
              data-testid="contact-email-card"
              className="service-card bg-rose rounded-3xl p-8 text-center group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-white/30 transition-colors">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-serif text-xl font-medium text-white mb-2">Email</h3>
              <p className="font-sans text-white/80 text-sm">Himanshudodani77@gmail.com</p>
              <p className="font-sans text-white/50 text-xs mt-2">We respond within 24 hours</p>
            </a>
          </div>
        </div>
      </section>

      {/* Location Tabs with Maps */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
              Our Locations
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mt-4">
              Visit Us in Raipur
            </h2>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full max-w-lg mx-auto grid grid-cols-3 bg-white rounded-2xl p-1.5 shadow-sm border border-stone-100 mb-10 h-auto">
              {locations.map((loc) => (
                <TabsTrigger
                  key={loc.id}
                  value={loc.id}
                  data-testid={`location-tab-${loc.id}`}
                  className="rounded-xl py-3 px-4 font-sans text-sm font-medium data-[state=active]:bg-trust data-[state=active]:text-white data-[state=active]:shadow-sm transition-all"
                >
                  {loc.name}
                  {loc.badge && (
                    <span className="ml-1.5 text-[10px] bg-teal/30 text-teal-dark px-1.5 py-0.5 rounded-full data-[state=active]:bg-white/20 data-[state=active]:text-white">
                      {loc.badge}
                    </span>
                  )}
                </TabsTrigger>
              ))}
            </TabsList>

            {locations.map((loc) => (
              <TabsContent key={loc.id} value={loc.id}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Map */}
                  <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 h-[400px]">
                    <iframe
                      src={loc.mapSrc}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`${loc.name} Map`}
                    />
                  </div>

                  {/* Details */}
                  <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-stone-100">
                    <div className="flex items-center gap-3 mb-6">
                      <h3 className="font-serif text-2xl font-medium text-trust">
                        {loc.name}
                      </h3>
                      {loc.badge && (
                        <span className="text-xs bg-teal-light text-teal-dark px-3 py-1 rounded-full font-sans font-medium">
                          {loc.badge}
                        </span>
                      )}
                    </div>

                    <div className="space-y-5">
                      <div className="flex items-start gap-4">
                        <MapPin className="w-5 h-5 text-trust mt-0.5 shrink-0" />
                        <p className="font-sans text-gray-600">{loc.address}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Clock className="w-5 h-5 text-trust shrink-0" />
                        <p className="font-sans text-gray-600">{loc.hours}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Phone className="w-5 h-5 text-trust shrink-0" />
                        <a href={`tel:${loc.phone}`} className="font-sans text-trust font-medium hover:text-trust-light transition-colors">
                          +91 74711 68310
                        </a>
                      </div>
                    </div>

                    {/* Accessibility */}
                    <div className="mt-8 pt-6 border-t border-stone-100">
                      <h4 className="font-sans font-semibold text-sm text-trust mb-4">
                        Accessibility
                      </h4>
                      <div className="flex flex-wrap gap-4">
                        {loc.wheelchair && (
                          <div className="flex items-center gap-2 bg-teal-light/50 rounded-full px-4 py-2">
                            <Accessibility className="w-4 h-4 text-teal-dark" />
                            <span className="font-sans text-sm text-teal-dark">Wheelchair Access</span>
                          </div>
                        )}
                        {loc.parking && (
                          <div className="flex items-center gap-2 bg-teal-light/50 rounded-full px-4 py-2">
                            <Car className="w-4 h-4 text-teal-dark" />
                            <span className="font-sans text-sm text-teal-dark">Parking Available</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`get-directions-${loc.id}`}
                        className="bg-trust text-white rounded-full px-6 py-3 text-sm font-sans font-medium hover:bg-trust-light transition-colors inline-flex items-center gap-2"
                      >
                        Get Directions
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href="tel:+917471168310"
                        className="border border-trust text-trust rounded-full px-6 py-3 text-sm font-sans font-medium hover:bg-trust/5 transition-colors inline-flex items-center gap-2"
                      >
                        <Phone className="w-4 h-4" />
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* SEO Keywords Section */}
      <section className="py-20 md:py-24 bg-trust">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-white mb-4">
            Start Your Fertility Journey Today
          </h2>
          <p className="font-sans text-white/70 text-lg max-w-xl mx-auto mb-10">
            Raipur's most trusted IVF center is just a call away. No waiting, no formalities.
          </p>
          <a
            href="tel:+917471168310"
            data-testid="contact-cta-call-btn"
            className="bg-white text-trust rounded-full px-10 py-4 text-sm font-sans font-semibold hover:bg-rose-light transition-colors inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Call +91 74711 68310
          </a>
        </div>
      </section>
    </main>
  );
}
