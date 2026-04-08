import { useState, useEffect } from "react";
import { TestimonialCard } from "../components/TestimonialCard";
import { CTASection } from "../components/CTASection";

export function Testimonials() {
  const [years, setYears] = useState(0);
  const [cases, setCases] = useState(0);
  const [success, setSuccess] = useState(0);
  const [clients, setClients] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setYears((prev) => (prev < 10 ? prev + 1 : 10));
      setCases((prev) => (prev < 500 ? prev + 10 : 500));
      setSuccess((prev) => (prev < 95 ? prev + 1 : 95));
      setClients((prev) => (prev < 100 ? prev + 1 : 100));
    }, 30);

    return () => clearInterval(interval);
  }, []);
  const testimonials = [
    {
      name: "Rajesh Patil",
      case: "Divorce Case",
      rating: 5,
      text: "Advocate Kiran Ghadage handled my divorce case with great professionalism and empathy. The entire process was explained clearly, and I received excellent legal guidance throughout. Highly recommended for family law matters!",
    },
    {
      name: "Sunita Deshmukh",
      case: "Maintenance Case",
      rating: 5,
      text: "Very helpful and supportive throughout my maintenance case. The advocate understood my situation and fought for my rights effectively. Got excellent results and fair maintenance amount. Thank you for your dedicated service.",
    },
    {
      name: "Mohan Jadhav",
      case: "498A Defense",
      rating: 5,
      text: "Expert handling of my 498A case. Advocate Kiran Ghadage's knowledge of law and strategic approach helped me get relief. Always available for consultation and kept me updated on case progress. Grateful for the support.",
    },
    {
      name: "Priya Kulkarni",
      case: "Domestic Violence",
      rating: 5,
      text: "I was going through a difficult time dealing with domestic violence. Advocate Kiran Ghadage provided not just legal support but also emotional support. Got protection order quickly and case was handled professionally.",
    },
    {
      name: "Anil Shinde",
      case: "Bail Application",
      rating: 5,
      text: "Needed urgent bail for my brother in a criminal case. Advocate Kiran Ghadage acted swiftly and got anticipatory bail approved. Very efficient and knowledgeable. Would definitely recommend for criminal matters.",
    },
    {
      name: "Kavita Pawar",
      case: "Child Custody",
      rating: 5,
      text: "Excellent representation in my child custody case. The advocate understood my concerns as a mother and presented strong arguments in court. I got custody of my children. Thank you so much!",
    },
    {
      name: "Santosh Kumbhar",
      case: "Criminal Defense",
      rating: 5,
      text: "Was falsely implicated in a criminal case. Advocate Kiran Ghadage took up my case and proved my innocence. Strong defense strategy and excellent court representation. Very satisfied with the outcome.",
    },
    {
      name: "Madhuri Gaikwad",
      case: "Divorce & Alimony",
      rating: 5,
      text: "Got fair alimony settlement in my divorce case thanks to Advocate Kiran Ghadage's expert negotiation skills. Very professional, transparent about fees, and genuinely cares about clients. Highly recommend!",
    },
    {
      name: "Vikas Thorat",
      case: "FIR Quashing",
      rating: 5,
      text: "Helped me get FIR quashed in High Court. The advocate's knowledge of criminal law and experience in higher courts was evident. Case was handled efficiently and got favorable order. Thank you!",
    },
    {
      name: "Rekha Salunkhe",
      case: "Maintenance for Parents",
      rating: 5,
      text: "Filed maintenance case for my elderly parents who were neglected by their son. Advocate Kiran Ghadage handled the sensitive matter with care and got maintenance order. Very grateful for the help.",
    },
    {
      name: "Prakash Nikam",
      case: "Mutual Consent Divorce",
      rating: 5,
      text: "Both parties wanted mutual consent divorce. The advocate made the process smooth and completed it in minimum time. No unnecessary delays, transparent fees, and professional handling. Highly satisfied.",
    },
    {
      name: "Anita Bhosale",
      case: "498A & Dowry",
      rating: 5,
      text: "Filed 498A case against husband and in-laws for dowry harassment. Advocate Kiran Ghadage represented me strongly and got justice. Very supportive and understanding of my situation. Thank you for everything.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Client Testimonials
          </h1>
          <p className="text-xl text-white/90">
            What our satisfied clients say about our legal services
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                {cases}+
              </div>
              <div className="text-[#0B3C5D]">Cases Handled</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                {success}%
              </div>
              <div className="text-[#0B3C5D]">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                {clients}%
              </div>
              <div className="text-[#0B3C5D]">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                {years}+
              </div>
              <div className="text-[#0B3C5D]">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Read What Our Clients Say
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">
              Real experiences from clients who trusted us with their legal
              matters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Get Legal Help?"
        subtitle="Join hundreds of satisfied clients who chose Advocate Kiran Ghadage for their legal representation"
      />
    </div>
  );
}
