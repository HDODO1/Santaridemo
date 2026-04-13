import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Accessibility,
  Car,
  MessageCircle,
  ArrowRight,
  Star,
} from "lucide-react";

const location = {
  name: "Shankar Nagar",
  address: "Bharat Mata Chowk, Main Rd, Opposite State Guest House, Shankar Nagar, Raipur, Chhattisgarh 492001",
  hours: [
    { day: "Monday - Saturday", time: "9:00 AM - 8:00 PM" },
    { day: "Sunday", time: "10:00 AM - 12:00 PM" },
  ],
  phone: "+917471168310",
  wheelchair: true,
  parking: true,
  mapSrc: "https://maps.google.com/maps?q=Dr+Shilpa+Pawar+chaurasia+Shankar+Nagar+Raipur+Chhattisgarh&output=embed",
  directionsUrl: "https://maps.app.goo.gl/uW3nqFFcYBqivNcs7",
};

export default function ContactPage() {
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
            Visit us at our Shankar Nagar clinic or reach us anytime via phone, WhatsApp, or email.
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

      {/* Single Location with Map */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
              Our Location
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mt-4">
              Visit Us in Raipur
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 h-[450px]">
              <iframe
                src={location.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Santati Fertility - Shankar Nagar"
              />
            </div>

            {/* Details */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-stone-100">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-serif text-2xl font-medium text-trust">
                  Santati Fertility Woman Care
                </h3>
              </div>
              <p className="font-sans text-sm text-teal-dark font-medium mb-8">
                Shankar Nagar, Raipur
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-trust mt-0.5 shrink-0" />
                  <p className="font-sans text-gray-600">{location.address}</p>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-trust mt-0.5 shrink-0" />
                  <div>
                    {location.hours.map((h, i) => (
                      <p key={i} className="font-sans text-gray-600">
                        <span className="font-medium text-gray-700">{h.day}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-trust shrink-0" />
                  <a
                    href="tel:+917471168310"
                    className="font-sans text-trust font-medium hover:text-trust-light transition-colors"
                  >
                    +91 74711 68310
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 shrink-0" />
                  <p className="font-sans text-gray-600">
                    <span className="font-medium text-gray-700">4.9</span> rating from 212+ Google reviews
                  </p>
                </div>
              </div>

              {/* Accessibility */}
              <div className="mt-8 pt-6 border-t border-stone-100">
                <h4 className="font-sans font-semibold text-sm text-trust mb-4">
                  Accessibility
                </h4>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-teal-light/50 rounded-full px-4 py-2">
                    <Accessibility className="w-4 h-4 text-teal-dark" />
                    <span className="font-sans text-sm text-teal-dark">Wheelchair Access</span>
                  </div>
                  <div className="flex items-center gap-2 bg-teal-light/50 rounded-full px-4 py-2">
                    <Car className="w-4 h-4 text-teal-dark" />
                    <span className="font-sans text-sm text-teal-dark">Parking Available</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="get-directions-btn"
                  className="bg-trust text-white rounded-full px-6 py-3 text-sm font-sans font-medium hover:bg-trust-light transition-colors inline-flex items-center gap-2"
                >
                  Get Directions
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+917471168310"
                  data-testid="location-call-btn"
                  className="border border-trust text-trust rounded-full px-6 py-3 text-sm font-sans font-medium hover:bg-trust/5 transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/917471168310"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="location-whatsapp-btn"
                  className="border border-[#25D366] text-[#25D366] rounded-full px-6 py-3 text-sm font-sans font-medium hover:bg-[#25D366]/5 transition-colors inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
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
