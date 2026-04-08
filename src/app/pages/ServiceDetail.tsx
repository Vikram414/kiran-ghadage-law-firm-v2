import { useParams, Link } from "react-router";
import { Heart, Shield, Users, FileText, Lock, Gavel, CheckCircle2, FileCheck, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { CTASection } from "../components/CTASection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

export function ServiceDetail() {
  const { serviceId } = useParams();

  const servicesData: Record<string, any> = {
    divorce: {
      icon: Heart,
      title: "Divorce Cases",
      subtitle: "Expert Legal Assistance for Divorce Proceedings",
      description: "Divorce is a significant life decision that requires careful legal guidance. We provide comprehensive support for both mutual consent and contested divorce cases, ensuring your rights are protected throughout the process.",
      whatIs: "Divorce is the legal dissolution of marriage, terminating the marital relationship between spouses. In India, divorce can be obtained through mutual consent (Section 13B of Hindu Marriage Act) or contested proceedings (Section 13 of Hindu Marriage Act) based on specific grounds.",
      howWeHelp: [
        "Filing divorce petitions with complete documentation",
        "Representing clients in family court proceedings",
        "Negotiating alimony and maintenance settlements",
        "Child custody and visitation rights arrangements",
        "Property division and asset distribution",
        "Mediation and settlement negotiations",
        "Appeals in higher courts if needed",
      ],
      process: [
        "Initial consultation and case assessment",
        "Drafting and filing divorce petition",
        "Service of notice to respondent",
        "Court hearings and evidence presentation",
        "Settlement negotiations or trial",
        "Final decree of divorce",
      ],
      documents: [
        "Marriage certificate",
        "Address proof of both parties",
        "Evidence supporting grounds for divorce",
        "Income and asset statements",
        "Photos and other supporting documents",
        "Identity proof (Aadhaar, PAN card)",
      ],
      faqs: [
        {
          question: "How long does a divorce case take?",
          answer: "Mutual consent divorce typically takes 6-18 months. Contested divorce may take 2-5 years depending on case complexity and court proceedings.",
        },
        {
          question: "What are the grounds for divorce?",
          answer: "Grounds include adultery, cruelty, desertion, conversion, mental disorder, communicable disease, renunciation, and presumption of death.",
        },
        {
          question: "Can I get maintenance during divorce proceedings?",
          answer: "Yes, interim maintenance can be claimed during divorce proceedings under Section 24 of Hindu Marriage Act.",
        },
        {
          question: "What about child custody?",
          answer: "Child custody is decided based on the child's best interests, considering factors like age, parent's capability, and child's preference if mature.",
        },
      ],
    },
    "498a": {
      icon: Shield,
      title: "498A IPC Cases",
      subtitle: "Defense Representation in Cruelty Cases",
      description: "Section 498A IPC deals with cruelty by husband or his relatives. We provide strong defense representation ensuring your rights are protected and fair trial procedures are followed.",
      whatIs: "Section 498A of the Indian Penal Code deals with cruelty by husband or relatives of husband against a married woman. It is a cognizable, non-bailable offense punishable with imprisonment up to 3 years and fine.",
      howWeHelp: [
        "Strategic defense planning and case analysis",
        "Filing anticipatory bail applications",
        "Representation in bail hearings",
        "Challenging false allegations with evidence",
        "Quashing petitions in High Court",
        "Trial representation and cross-examination",
        "Appeals and revision petitions",
      ],
      process: [
        "Case evaluation and defense strategy",
        "Anticipatory bail application",
        "Collection of evidence and witnesses",
        "Filing reply to allegations",
        "Court hearings and trial proceedings",
        "Final judgment and appeals if required",
      ],
      documents: [
        "FIR copy and charge sheet",
        "Marriage certificate and photos",
        "Evidence of good conduct",
        "Financial records and documents",
        "Witness statements",
        "Communication records (messages, emails)",
      ],
      faqs: [
        {
          question: "Is 498A a bailable offense?",
          answer: "No, 498A is a non-bailable offense. However, bail can be obtained through proper legal representation and strong grounds.",
        },
        {
          question: "Can 498A case be settled?",
          answer: "Yes, 498A cases can be settled through mutual agreement and quashing petition can be filed in High Court.",
        },
        {
          question: "What is the punishment for 498A?",
          answer: "Punishment includes imprisonment up to 3 years and fine. However, conviction requires proper evidence and proof beyond reasonable doubt.",
        },
        {
          question: "How to get anticipatory bail?",
          answer: "Anticipatory bail can be obtained by filing application in Sessions Court or High Court with proper grounds and legal representation.",
        },
      ],
    },
    "domestic-violence": {
      icon: Users,
      title: "Domestic Violence Act",
      subtitle: "Protection Under Domestic Violence Act",
      description: "The Protection of Women from Domestic Violence Act, 2005 provides protection to women from domestic violence. We assist both in obtaining protection orders and defending against false allegations.",
      whatIs: "The Domestic Violence Act, 2005 is a civil law providing protection to women from domestic violence including physical, emotional, sexual, verbal, and economic abuse by husband or relatives.",
      howWeHelp: [
        "Filing domestic violence complaints",
        "Obtaining protection orders",
        "Residence orders and monetary relief",
        "Custody orders for children",
        "Defense against false DV allegations",
        "Mediation and settlement",
        "Appeals and modifications",
      ],
      process: [
        "Filing complaint with Magistrate",
        "Protection Officer's report",
        "Interim relief orders",
        "Evidence and hearing",
        "Final orders for relief",
        "Enforcement of orders",
      ],
      documents: [
        "Complaint application",
        "Evidence of violence (medical, photos)",
        "Marriage proof",
        "Residence proof",
        "Income and financial documents",
        "Witness statements",
      ],
      faqs: [
        {
          question: "Who can file DV case?",
          answer: "Any woman in a domestic relationship including wife, live-in partner, sister, mother, or female relative can file DV case.",
        },
        {
          question: "What relief can be obtained?",
          answer: "Relief includes protection order, residence order, monetary relief, custody of children, and compensation.",
        },
        {
          question: "Is DV Act criminal or civil?",
          answer: "DV Act is a civil law but violations of protection orders can lead to criminal prosecution.",
        },
        {
          question: "How long does DV case take?",
          answer: "DV cases are typically disposed within 60 days but may take longer depending on case complexity.",
        },
      ],
    },
    maintenance: {
      icon: FileText,
      title: "Maintenance Under Section 125 CrPC",
      subtitle: "Legal Assistance for Maintenance Claims",
      description: "Section 125 of CrPC provides maintenance to wife, children, and parents who are unable to maintain themselves. We help secure adequate maintenance through legal proceedings.",
      whatIs: "Section 125 CrPC is a provision for claiming maintenance from husband/father for wife, children, and parents who cannot maintain themselves. It is a summary proceeding for quick relief.",
      howWeHelp: [
        "Filing maintenance applications",
        "Calculating appropriate maintenance amount",
        "Proving income and financial capacity",
        "Representation in maintenance hearings",
        "Enforcement of maintenance orders",
        "Modification of maintenance amount",
        "Appeals against inadequate maintenance",
      ],
      process: [
        "Filing maintenance petition",
        "Notice to respondent",
        "Evidence and income proof",
        "Court hearings",
        "Interim maintenance order",
        "Final maintenance order",
      ],
      documents: [
        "Marriage certificate",
        "Income proof of husband",
        "Bank statements",
        "Living expenses details",
        "Children's school records",
        "Medical bills and expenses",
      ],
      faqs: [
        {
          question: "Who is eligible for maintenance?",
          answer: "Wife, minor children, major children (if unable to maintain), and parents (if unable to maintain) are eligible.",
        },
        {
          question: "How much maintenance can be claimed?",
          answer: "Maintenance amount depends on husband's income, wife's needs, and standard of living. Typically 25-30% of husband's income.",
        },
        {
          question: "When does maintenance start?",
          answer: "Interim maintenance can be granted during proceedings. Final maintenance is effective from date of order.",
        },
        {
          question: "Can working wife claim maintenance?",
          answer: "Yes, working wife can claim maintenance if her income is insufficient to maintain her standard of living.",
        },
      ],
    },
    bail: {
      icon: Lock,
      title: "Bail Applications",
      subtitle: "Swift Bail Assistance in Criminal Cases",
      description: "Securing bail is crucial in criminal cases. We provide expert representation for regular bail, anticipatory bail, and interim bail applications with strong legal arguments.",
      whatIs: "Bail is the temporary release of an accused person from custody, subject to conditions. It can be regular bail (after arrest), anticipatory bail (before arrest), or interim bail (temporary relief).",
      howWeHelp: [
        "Filing anticipatory bail applications",
        "Regular bail representation",
        "Interim bail for urgent cases",
        "Strong legal arguments for bail",
        "Compliance with bail conditions",
        "Cancellation of bail opposition",
        "Appeals in higher courts",
      ],
      process: [
        "Case analysis and bail grounds",
        "Drafting bail application",
        "Filing in appropriate court",
        "Bail hearing arguments",
        "Bail order and conditions",
        "Execution of bail bonds",
      ],
      documents: [
        "FIR copy",
        "Arrest memo (if arrested)",
        "Character certificates",
        "Surety documents",
        "Address proof",
        "Medical certificates (if applicable)",
      ],
      faqs: [
        {
          question: "What is anticipatory bail?",
          answer: "Anticipatory bail is pre-arrest bail granted under Section 438 CrPC when a person anticipates arrest in non-bailable offense.",
        },
        {
          question: "In which cases bail is not granted?",
          answer: "Bail may be difficult in serious offenses like murder, rape, terrorism, and cases with strong evidence and flight risk.",
        },
        {
          question: "How long does bail hearing take?",
          answer: "Bail hearings typically take 1-7 days depending on court schedule and case urgency.",
        },
        {
          question: "What happens if bail conditions are violated?",
          answer: "Violation of bail conditions can lead to cancellation of bail and re-arrest of the accused.",
        },
      ],
    },
    criminal: {
      icon: Gavel,
      title: "Criminal Cases",
      subtitle: "Comprehensive Criminal Defense",
      description: "Expert criminal law defense for all types of criminal cases including trial representation, FIR quashing, and appeals in higher courts with strategic legal approach.",
      whatIs: "Criminal cases involve prosecution by the state for offenses against law and society. These include cognizable and non-cognizable offenses, bailable and non-bailable offenses under IPC and special laws.",
      howWeHelp: [
        "FIR quashing petitions",
        "Anticipatory and regular bail",
        "Trial representation and defense",
        "Cross-examination of witnesses",
        "Discharge and acquittal petitions",
        "Appeals and revisions",
        "Compounding of offenses",
      ],
      process: [
        "FIR and investigation stage",
        "Charge sheet filing",
        "Framing of charges",
        "Trial and evidence",
        "Arguments and judgment",
        "Appeals if required",
      ],
      documents: [
        "FIR and charge sheet",
        "Case diary and investigation papers",
        "Witness statements",
        "Evidence and documents",
        "Previous court orders",
        "Character and conduct certificates",
      ],
      faqs: [
        {
          question: "What is FIR quashing?",
          answer: "FIR quashing is a remedy under Section 482 CrPC where High Court can quash FIR if it is false, frivolous, or lacks prima facie case.",
        },
        {
          question: "How long does criminal trial take?",
          answer: "Criminal trials typically take 2-5 years depending on case complexity, evidence, and court proceedings.",
        },
        {
          question: "Can criminal case be settled?",
          answer: "Compoundable offenses can be settled with mutual agreement. Non-compoundable offenses cannot be settled directly.",
        },
        {
          question: "What is the role of defense lawyer?",
          answer: "Defense lawyer protects accused's rights, cross-examines witnesses, presents defense evidence, and argues for acquittal or lesser punishment.",
        },
      ],
    },
  };

  const service = servicesData[serviceId || ""];

  if (!service) {
    return (
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-[#0B3C5D] mb-4">Service Not Found</h1>
          <p className="text-[#666] mb-6">The service you're looking for doesn't exist.</p>
          <Link to="/services">
            <Button className="bg-[#0B3C5D] text-white hover:bg-[#0d4d7a]">
              Back to Services
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-[#D4AF37] rounded-lg flex items-center justify-center">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">{service.title}</h1>
              <p className="text-xl text-white/90 mt-2">{service.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-12 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-[#666] leading-relaxed">{service.description}</p>
        </div>
      </section>

      {/* What Is Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="w-8 h-8 text-[#D4AF37] flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-4">What is {service.title}?</h2>
              <p className="text-[#666] leading-relaxed">{service.whatIs}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0B3C5D] mb-8">How We Help You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.howWeHelp.map((item: string, index: number) => (
              <div key={index} className="flex gap-3 items-start bg-white p-4 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span className="text-[#666]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0B3C5D] mb-8">Legal Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.process.map((step: string, index: number) => (
              <div key={index} className="bg-[#F5F5F5] p-6 rounded-lg">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-white">{index + 1}</span>
                </div>
                <p className="text-[#0B3C5D] font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 mb-6">
            <FileCheck className="w-8 h-8 text-[#D4AF37] flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">Documents Required</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.documents.map((doc: string, index: number) => (
                  <div key={index} className="flex gap-3 items-center bg-white p-4 rounded-lg">
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                    <span className="text-[#666]">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0B3C5D] mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {service.faqs.map((faq: any, index: number) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-[#F5F5F5] px-6 rounded-lg border-none">
                  <AccordionTrigger className="text-[#0B3C5D] hover:text-[#D4AF37] text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#666]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Need Help with This Case?"
        subtitle="Contact Advocate Kiran Ghadage for expert legal assistance and representation"
      />
    </div>
  );
}
