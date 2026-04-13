import { Shield, Heart, BookOpen, Scale, Award, CheckCircle } from "lucide-react";

const DOCTOR_IMG = "https://images.unsplash.com/photo-1659353888906-adb3e0041693?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwzfHxmZW1hbGUlMjBkb2N0b3IlMjBzdGV0aG9zY29wZSUyMHNtaWxpbmclMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzYwNjEwNjZ8MA&ixlib=rb-4.1.0&q=85";

const milestones = [
  { year: "2012", text: "Dr. Shilpa begins her journey in reproductive medicine after completing MD and DGO." },
  { year: "2016", text: "Establishes Santati Fertility at Shankar Nagar, Raipur with a vision of ethical fertility care." },
  { year: "2019", text: "Expands to three locations across Raipur. Introduces advanced 3D/4D sonography services." },
  { year: "2021", text: "First in Chhattisgarh to achieve full compliance with the new Surrogacy and ART Regulation Acts." },
  { year: "2024", text: "Installs NASA-grade Aeroside filtration and Japanese triple gas incubators. Achieves 80% IVF success rate." },
  { year: "2026", text: "Recognized as 2026 Legal ART Specialist. Crosses 10,000+ happy families milestone." },
];

export default function AboutPage() {
  return (
    <main data-testid="about-page" className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
                Our Story
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl font-light text-trust mt-4 leading-[1.1]">
                A Mission Born from
                <span className="block font-medium text-rose-dark">Compassion</span>
              </h1>
              <p className="font-sans text-gray-500 text-lg leading-relaxed mt-8 max-w-lg">
                Santati was founded on a simple yet powerful belief: every couple deserves access to honest, ethical fertility care without the pressure of unnecessary procedures. Our name, meaning "offspring" in Sanskrit, embodies our singular mission.
              </p>
              <p className="font-sans text-gray-500 text-lg leading-relaxed mt-4 max-w-lg">
                Guided by the philosophy of <strong className="text-trust">"Vasudhaiva Kutumbakam"</strong> &mdash; the world is one family &mdash; Dr. Shilpa Pawar Chaurasia has built Santati into Raipur's most trusted fertility center.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={DOCTOR_IMG}
                  alt="Dr. Shilpa Pawar Chaurasia"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-5 border border-stone-100">
                <div className="font-serif text-3xl font-medium text-trust">14+</div>
                <div className="font-sans text-sm text-gray-500">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
              Our Philosophy
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mt-4">
              The Santati Approach
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Patient-First Ethics",
                desc: "We always start with the least invasive approach. Simple medical management comes before advanced ART procedures. No unnecessary treatments, ever.",
              },
              {
                icon: BookOpen,
                title: "Complete Transparency",
                desc: "Every test, procedure, and cost is explained upfront. We believe informed patients make better decisions. No hidden charges, no surprises.",
              },
              {
                icon: Shield,
                title: "Legal Compliance",
                desc: "As a registered ART center under the 2021 Surrogacy and ART Acts, we maintain the highest standards of legal and ethical compliance.",
              },
            ].map((item, i) => (
              <div
                key={i}
                data-testid={`philosophy-card-${i}`}
                className="bg-stone-50 rounded-3xl p-8 md:p-10"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <item.icon className="w-7 h-7 text-trust" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-trust mb-3">{item.title}</h3>
                <p className="font-sans text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
              Our Journey
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mt-4">
              Milestones of Care
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <div key={i} data-testid={`milestone-${i}`} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-trust rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white font-sans text-xs font-bold">{m.year}</span>
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-trust/10 mt-2" />
                  )}
                </div>
                <div className="pt-2 pb-8">
                  <p className="font-sans text-gray-600 leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-trust rounded-3xl p-10 md:p-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Scale className="w-8 h-8 text-teal" />
                  <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal font-sans">
                    Legal Compliance
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white mb-4">
                  2021 Surrogacy & ART Act Compliant
                </h2>
                <p className="font-sans text-white/70 leading-relaxed">
                  Santati is fully registered and compliant with the Surrogacy (Regulation) Act, 2021 and the Assisted Reproductive Technology (Regulation) Act, 2021. As a 2026 Legal ART Specialist, Dr. Shilpa ensures every procedure adheres to the latest regulatory framework.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  "Registered ART Bank & Clinic",
                  "ICMR Guidelines Compliant",
                  "Legal Surrogacy Coordination",
                  "Patient Consent Protocols",
                  "Data Privacy & Confidentiality",
                  "Annual Compliance Audits",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-teal shrink-0" />
                    <span className="font-sans text-white/90 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
