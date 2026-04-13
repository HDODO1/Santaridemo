import { Phone } from "lucide-react";

export default function StickyAppointment() {
  return (
    <a
      href="tel:+917471168310"
      data-testid="sticky-book-appointment-btn"
      className="fixed bottom-6 right-6 z-50 floating-cta bg-trust hover:bg-trust-light text-white rounded-full px-6 py-3.5 flex items-center gap-2.5 shadow-xl transition-colors font-sans font-medium text-sm"
    >
      <Phone className="w-5 h-5" />
      <span className="hidden sm:inline">Book Appointment</span>
    </a>
  );
}
