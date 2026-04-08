import { Heart, Shield, Users, FileText, Lock, Gavel } from "lucide-react";
import { ServiceCard } from "../components/ServiceCard";
import { CTASection } from "../components/CTASection";

export function Services() {
  const services = [
    {
      icon: Heart,
      title: "Divorce Cases",
      description: "Expert legal assistance for both mutual consent and contested divorce proceedings. We handle all aspects including alimony, child custody, and property division with sensitivity and professionalism.",
      link: "/services/divorce",
    },
    {
      icon: Shield,
      title: "498A Cases",
      description: "Comprehensive defense representation in 498A IPC cases (cruelty by husband or relatives). Strategic legal approach to protect your rights and ensure fair trial proceedings.",
      link: "/services/498a",
    },
    {
      icon: Users,
      title: "Domestic Violence Act",
      description: "Protection and legal assistance under the Domestic Violence Act. Filing protection orders, securing reliefs, and representing victims or defending against false allegations.",
      link: "/services/domestic-violence",
    },
    {
      icon: FileText,
      title: "Maintenance (Section 125)",
      description: "Legal representation for maintenance claims under Section 125 CrPC. Assistance for wife, children, and parents in securing adequate maintenance and financial support.",
      link: "/services/maintenance",
    },
    {
      icon: Lock,
      title: "Bail Applications",
      description: "Swift and effective bail applications in criminal cases. Regular bail, anticipatory bail, and interim bail with strong legal arguments and prompt court representation.",
      link: "/services/bail",
    },
    {
      icon: Gavel,
      title: "Criminal Cases",
      description: "Comprehensive criminal law defense including FIR quashing, anticipatory bail, trial representation, and appeals. Experienced handling of all types of criminal matters.",
      link: "/services/criminal",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Legal Services</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Comprehensive legal services with expert representation in family law, criminal cases, and civil matters
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Info */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              How We Help You
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">
              Our comprehensive approach ensures you receive the best legal representation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">Initial Consultation</h3>
              <p className="text-[#666]">
                Free initial consultation to understand your case and provide preliminary legal advice
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">Case Strategy</h3>
              <p className="text-[#666]">
                Develop a tailored legal strategy based on case facts and desired outcomes
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">Legal Representation</h3>
              <p className="text-[#666]">
                Expert court representation with regular updates and transparent communication
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
