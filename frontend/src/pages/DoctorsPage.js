import { Award, BookOpen, GraduationCap, Heart, Stethoscope, Users } from "lucide-react";
import { Link } from "react-router-dom";

const DOCTOR_IMG = "https://customer-assets.emergentagent.com/job_santati-fertility/artifacts/1k9banlc_dr%20shilpa%20chaurasia%20img.jpeg";

const teamMembers = [
  {
    name: "Dr. Priya Deshmukh",
    role: "Senior Embryologist",
    desc: "M.Sc. Clinical Embryology with 8+ years of experience in IVF laboratories. Specializes in ICSI, assisted hatching, and embryo vitrification.",
  },
  {
    name: "Dr. Ankit Sharma",
    role: "Andrologist",
    desc: "MD Pathology with fellowship in Andrology. Expert in male infertility diagnosis, sperm function tests, and surgical sperm retrieval techniques.",
  },
  {
    name: "Dr. Meena Gupta",
    role: "Fertility Counselor",
    desc: "Ph.D. Psychology with specialization in reproductive health counseling. Provides emotional support and guidance throughout the fertility journey.",
  },
  {
    name: "Sr. Rekha Tiwari",
    role: "IVF Coordinator",
    desc: "15+ years in fertility nursing. Manages patient coordination, cycle monitoring, and ensures seamless communication between patients and the medical team.",
  },
];

const specializations = [
  "In Vitro Fertilization (IVF)",
  "Intracytoplasmic Sperm Injection (ICSI)",
  "Recurrent IVF Failure Management",
  "Recurrent Pregnancy Loss",
  "Endometriosis & PCOS Treatment",
  "Advanced Laparoscopic Surgery",
  "3D/4D Diagnostic Sonography",
  "High-Risk Pregnancy Management",
  "Legal Surrogacy Coordination",
  "Male Infertility Evaluation",
];

export default function DoctorsPage() {
  return (
    <main data-testid="doctors-page" className="pt-20">
      {/* Tagline Banner */}
      <section className="bg-[#2D3E8B] py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-white text-base sm:text-lg md:text-xl font-medium" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Your Journey To Motherhood Starts Here 💙
          </p>
        </div>
      </section>

      {/* Hero Profile */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
            {/* Image */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl overflow-hidden shadow-lg sticky top-28">
                <img
                  src={DOCTOR_IMG}
                  alt="Dr. Shilpa Pawar Chaurasia"
                  className="w-full h-[550px] object-cover"
                />
                <div className="bg-white p-6">
                  <h2 className="font-serif text-2xl font-medium text-trust">
                    Dr. Shilpa Pawar Chaurasia
                  </h2>
                  <p className="font-sans text-sm text-gray-500 mt-1">
                    MBBS, MD, DGO, MS
                  </p>
                  <p className="font-sans text-sm text-teal-dark font-medium mt-2">
                    IVF & Fertility Specialist | 14+ Years Experience
                  </p>
                  <a
                    href="tel:+917471168310"
                    data-testid="doctor-book-appointment-btn"
                    className="mt-4 w-full bg-trust text-white rounded-full py-3 text-sm font-sans font-semibold hover:bg-trust-light transition-colors flex items-center justify-center gap-2"
                  >
                    Book Consultation
                  </a>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-3">
              <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
                Lead Specialist
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl font-light text-trust mt-4 leading-[1.1]">
                Dr. Shilpa Pawar
                <span className="block font-medium">Chaurasia</span>
              </h1>

              <div className="mt-10 space-y-6">
                <p className="font-sans text-gray-600 text-lg leading-relaxed">
                  With over 14 years of dedicated experience in reproductive medicine and gynecology,
                  Dr. Shilpa Pawar Chaurasia has established herself as Raipur's most trusted IVF
                  specialist. Her journey in medicine began with a deep passion for helping families
                  achieve their dream of parenthood.
                </p>
                <p className="font-sans text-gray-600 text-lg leading-relaxed">
                  Dr. Shilpa's approach is rooted in the philosophy of <strong className="text-trust">"Vasudhaiva Kutumbakam"</strong> &mdash;
                  treating every patient as family. She is known for her ethical, step-wise treatment
                  methodology where simple medical management is always explored before recommending
                  advanced assisted reproductive techniques.
                </p>
                <p className="font-sans text-gray-600 text-lg leading-relaxed">
                  Her expertise in handling complex cases, particularly <strong className="text-trust">recurrent IVF failure</strong> and
                  recurrent pregnancy loss, has made Santati a referral center for patients from
                  across Chhattisgarh, Madhya Pradesh, and neighboring states.
                </p>
              </div>

              {/* Qualifications */}
              <div className="mt-12">
                <h3 className="font-serif text-2xl font-medium text-trust mb-6 flex items-center gap-3">
                  <GraduationCap className="w-6 h-6 text-teal-dark" />
                  Qualifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { degree: "MBBS", from: "Government Medical College" },
                    { degree: "MD (Obstetrics & Gynecology)", from: "Post-Graduate Studies" },
                    { degree: "DGO (Diploma in Gynecology)", from: "Specialized Training" },
                    { degree: "MS (Master of Surgery)", from: "Advanced Surgical Training" },
                  ].map((q, i) => (
                    <div key={i} data-testid={`qualification-${i}`} className="bg-white rounded-2xl p-5 border border-stone-100">
                      <div className="font-sans font-semibold text-trust text-sm">{q.degree}</div>
                      <div className="font-sans text-gray-400 text-xs mt-1">{q.from}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specializations */}
              <div className="mt-12">
                <h3 className="font-serif text-2xl font-medium text-trust mb-6 flex items-center gap-3">
                  <Stethoscope className="w-6 h-6 text-teal-dark" />
                  Areas of Expertise
                </h3>
                <div className="flex flex-wrap gap-3">
                  {specializations.map((s, i) => (
                    <span
                      key={i}
                      className="bg-teal-light/50 text-teal-dark font-sans text-sm px-4 py-2 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multidisciplinary Team */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-teal-dark font-sans">
              Our Team
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-trust mt-4">
              Multidisciplinary Excellence
            </h2>
            <p className="font-sans text-gray-500 text-lg mt-4 max-w-2xl mx-auto">
              A dedicated team of specialists working together to provide comprehensive fertility care.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                data-testid={`team-member-${i}`}
                className="service-card bg-stone-50 rounded-3xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-trust/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Users className="w-8 h-8 text-trust" />
                </div>
                <h3 className="font-serif text-xl font-medium text-trust">{member.name}</h3>
                <p className="font-sans text-sm text-teal-dark font-medium mt-1">{member.role}</p>
                <p className="font-sans text-gray-500 text-sm mt-3 leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
