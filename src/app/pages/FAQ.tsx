import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { CTASection } from "../components/CTASection";
import { Heart, Shield, Users, FileText, Lock, Gavel } from "lucide-react";

export function FAQ() {
  const faqCategories = [
    {
      category: "General",
      icon: FileText,
      faqs: [
        {
          question: "What areas of law do you practice?",
          answer:
            "We specialize in family law (divorce, maintenance, child custody), criminal law (498A, bail, FIR quashing), and domestic violence cases. We handle both trial and appellate matters in these areas.",
        },
        {
          question: "How do I schedule a consultation?",
          answer:
            "You can book an appointment by calling us, sending a WhatsApp message, or filling out the appointment form on our website. We typically respond within 24 hours.",
        },
        {
          question: "What are your consultation fees?",
          answer:
            "Initial consultation is free. After case evaluation, we provide transparent fee structure based on case complexity. We believe in affordable legal services without hidden charges.",
        },
        {
          question: "Do you handle cases outside Pandharpur?",
          answer:
            "Yes, we handle cases in Pandharpur, Solapur, and surrounding districts. We also appear in Bombay High Court for appeals and special matters.",
        },
      ],
    },
    {
      category: "Divorce Cases",
      icon: Heart,
      faqs: [
        {
          question: "How long does a divorce case take?",
          answer:
            "Mutual consent divorce typically takes 6-18 months including mandatory waiting periods. Contested divorce may take 2-5 years depending on case complexity and court schedule.",
        },
        {
          question: "What documents are needed for divorce?",
          answer:
            "Key documents include marriage certificate, address proof, photos, evidence supporting grounds for divorce, income details, and identity proofs. We guide you through complete documentation.",
        },
        {
          question: "Can I get maintenance during divorce proceedings?",
          answer:
            "Yes, you can claim interim maintenance under Section 24 of Hindu Marriage Act during divorce proceedings. The court decides based on income and needs.",
        },
        {
          question: "What happens to property in divorce?",
          answer:
            "Property division depends on ownership, contribution, and circumstances. Jointly owned property is typically divided. We help negotiate fair settlement.",
        },
      ],
    },
    {
      category: "498A & Criminal Cases",
      icon: Shield,
      faqs: [
        {
          question: "Is 498A a bailable offense?",
          answer:
            "No, 498A IPC is a non-bailable offense. However, bail can be obtained through Sessions Court or High Court with proper legal representation and grounds.",
        },
        {
          question: "Can 498A case be settled?",
          answer:
            "Yes, 498A cases can be settled through mutual agreement. After settlement, quashing petition can be filed in High Court under Section 482 CrPC.",
        },
        {
          question: "What is anticipatory bail?",
          answer:
            "Anticipatory bail is pre-arrest bail granted under Section 438 CrPC when a person anticipates arrest in non-bailable offense. It protects from arrest during investigation.",
        },
        {
          question: "How to get FIR quashed?",
          answer:
            "FIR can be quashed by filing petition in High Court under Section 482 CrPC if FIR is false, frivolous, or lacks prima facie case. Mutual settlement also helps in quashing.",
        },
      ],
    },
    {
      category: "Domestic Violence",
      icon: Users,
      faqs: [
        {
          question: "Who can file domestic violence case?",
          answer:
            "Any woman in domestic relationship including wife, live-in partner, sister, mother, or female relative can file case under Protection of Women from Domestic Violence Act, 2005.",
        },
        {
          question: "What relief can I get in DV case?",
          answer:
            "Relief includes protection order (preventing violence), residence order (right to stay), monetary relief (maintenance and compensation), custody of children, and other orders for safety.",
        },
        {
          question: "Is DV Act criminal or civil?",
          answer:
            "DV Act is a civil law providing protection and relief. However, violation of protection orders can lead to criminal prosecution and punishment.",
        },
        {
          question: "How quickly can I get protection order?",
          answer:
            "Interim protection orders can be obtained within few days in urgent cases. Final orders are passed after hearing both parties, typically within 60 days.",
        },
      ],
    },
    {
      category: "Maintenance Cases",
      icon: FileText,
      faqs: [
        {
          question: "Who can claim maintenance under Section 125?",
          answer:
            "Wife, minor children, major children unable to maintain themselves, and parents unable to maintain themselves can claim maintenance under Section 125 CrPC.",
        },
        {
          question: "How much maintenance can I get?",
          answer:
            "Maintenance amount depends on husband's income, wife's needs, children's expenses, and standard of living. Typically 25-30% of husband's income is awarded.",
        },
        {
          question: "Can working wife get maintenance?",
          answer:
            "Yes, working wife can get maintenance if her income is insufficient to maintain her standard of living that she enjoyed during marriage.",
        },
        {
          question: "When does maintenance payment start?",
          answer:
            "Interim maintenance can be granted during proceedings. Final maintenance is effective from date of order. Arrears can also be claimed for past period.",
        },
      ],
    },
    {
      category: "Bail Applications",
      icon: Lock,
      faqs: [
        {
          question:
            "What is the difference between regular and anticipatory bail?",
          answer:
            "Regular bail is applied after arrest to get release from custody. Anticipatory bail is applied before arrest to prevent arrest in non-bailable offense.",
        },
        {
          question: "How long does bail hearing take?",
          answer:
            "Regular bail hearings typically take 2-7 days. Anticipatory bail may take 1-3 weeks. Urgent cases can be expedited with proper grounds.",
        },
        {
          question: "What conditions are imposed in bail?",
          answer:
            "Common conditions include furnishing surety, not leaving jurisdiction without permission, cooperating with investigation, not threatening witnesses, and appearing for trial.",
        },
        {
          question: "Can bail be cancelled?",
          answer:
            "Yes, bail can be cancelled if accused violates bail conditions, threatens witnesses, absconds, or commits another offense during bail period.",
        },
      ],
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-white/90">
            Find answers to common legal questions
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ">
          {faqCategories.map((category, catIndex) => (
            <div key={catIndex} className="mb-12 ">
              <div className="flex items-center gap-3 mb-6 ">
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center ">
                  <category.icon className="w-6 h-6 text-[#D4AF37] " />
                </div>
                <h2 className="text-2xl font-bold text-[#0B3C5D]">
                  {category.category}
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                {category.faqs.map((faq, faqIndex) => (
                  <AccordionItem
                    key={faqIndex}
                    value={`${catIndex}-${faqIndex}`}
                    className="bg-[#F5F5F5] px-6 rounded-lg border-none"
                  >
                    <AccordionTrigger className="text-[#0B3C5D] hover:text-[#D4AF37] text-left cursor-pointer">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-[#666] leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions Section */}
      <section className="py-12 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#0B3C5D] mb-4">
            Still Have Questions?
          </h2>
          <p className="text-[#666] text-lg mb-8 max-w-2xl mx-auto">
            Can't find the answer you're looking for? Our legal team is here to
            help you with personalized advice for your specific situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/appointment" className="inline-block">
              <button className="bg-[#0B3C5D] text-white px-8 py-3 rounded-lg hover:bg-[#0d4d7a] transition-colors font-medium cursor-pointer">
                Book Consultation
              </button>
            </a>
            <a href="/contact" className="inline-block">
              <button className="border-2 border-[#0B3C5D] text-[#0B3C5D] px-8 py-3 rounded-lg hover:bg-[#0B3C5D] hover:text-white transition-colors font-medium cursor-pointer">
                Contact Us
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
