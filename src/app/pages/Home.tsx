import { Link } from "react-router";
import { useState, useEffect } from "react";
import {
  Phone,
  MessageCircle,
  Users,
  Clock,
  Shield,
  Lock,
  Scale,
  Heart,
  Gavel,
  FileText,
  Award,
  TrendingUp,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { ServiceCard } from "../components/ServiceCard";
import { TestimonialCard } from "../components/TestimonialCard";
import { CTASection } from "../components/CTASection";
import Slider from "react-slick";

export function Home() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true, // mouse hover -> pause
    arrows: true, // left right arrows
    cssEase: "ease-in-out",
  };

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
  const services = [
    {
      icon: Heart,
      title: "Divorce Cases",
      description:
        "Expert legal assistance for mutual consent and contested divorce cases with complete guidance.",
      link: "/services/divorce",
    },
    {
      icon: Shield,
      title: "498A Cases",
      description:
        "Defense representation in 498A IPC cases with strategic legal approach.",
      link: "/services/498a",
    },
    {
      icon: Users,
      title: "Domestic Violence",
      description:
        "Protection under Domestic Violence Act with comprehensive legal support.",
      link: "/services/domestic-violence",
    },
    {
      icon: FileText,
      title: "Maintenance 125",
      description:
        "Legal assistance for maintenance claims under Section 125 CrPC.",
      link: "/services/maintenance",
    },
    {
      icon: Lock,
      title: "Bail Applications",
      description:
        "Swift bail applications with effective representation in court.",
      link: "/services/bail",
    },
    {
      icon: Gavel,
      title: "Criminal Cases",
      description:
        "Comprehensive criminal law defense with experienced representation.",
      link: "/services/criminal",
    },
  ];

  type Advocate = {
    name: string;
    desc: string;
    image?: string;
  };

  const advocates: Advocate[] = [
    {
      image:
        "https://image3.jdomni.in/banner/10072025/97/37/3C/CE81395C567B5BB6C917CED86C_1752122409990.png?output-format=webp",
      name: "Adv Sharad Madhukar Pawar",
      desc: "B.S.L. LL.B (2010). Civil & Criminal litigation expert, specialized in revenue cases. Notary Advocate for Pandharpur jurisdiction.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/12/B7/2C/60BFAB75E42CDDBFD960E4A85E_1747457357663.png?output-format=webp",
      name: "Adv Santosh Rajaram Maske",
      desc: "LLB (2023). Criminal & Civil lawyer, Domestic Violence, Property disputes, Agriculture land disputes, Revenue & Road cases.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/F7/92/26/81DBF47AD49323E3785940FD40_1747457056514.jpg?output-format=webp",
      name: "Adv Ajit Ashok Ghadage",
      desc: "B.Sc. LLB (2020). Consumer, Property disputes, Domestic Violence, NDPS, Bail, Sec.138 & Motor Vehicle cases.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/FA/1B/03/AB68A29471D1702F5C544CBFC4_1747457632778.png?output-format=webp",
      name: "Adv Indrajeet Sunil Waghmare",
      desc: "B.Sc. LLB (2022). Criminal & Civil advocate handling Domestic Violence, Property disputes & revenue cases.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/03/D8/EB/6E72F89745B649C923955DBED7_1747458098299.png?output-format=webp",
      name: "Adv Ajay Sambhaji Shinde",
      desc: "Junior Advocate assisting in legal research, drafting, case preparation & court hearings.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/0C/94/0C/D30DB367DDFFD1F4CD7E652E05_1747462837702.jpg?output-format=webp",
      name: "Adv Hunnursiddha N. Mendgudale",
      desc: "Civil & Criminal, Consumer, Property, NDPS, Bail & Agriculture disputes specialist.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/49/DF/9B/3CC63F26CF67C47A7F8B1D449B_1747466305205.png?output-format=webp",
      name: "Adv Varsharani Raut-Pise",
      desc: "Civil & Criminal lawyer, Notary Advocate, expert in documentation & conveyancing.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/85/D2/8A/6755305126978DEA44A61FC2BA_1747473085744.png?output-format=webp",
      name: "Adv Dinesh Vitthal Koshti",
      desc: "Civil & Criminal, NDPS, Bail, Property disputes & Sec.138 cases.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/21052025/74/47/3D/C22ECD22D5C31DADEC6A29A702_1747804461149.jpg?output-format=webp",
      name: "Adv Shrikant Tanaji Bhise",
      desc: "Expert in Debt Recovery, SARFAESI, DRT, NCLT & Commercial litigation.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/17052025/57/F4/4D/C1BEF1DBC55475236B71C77A4D_1747476976604.png?output-format=webp",
      name: "Adv Pravin Tukaram Jadhav",
      desc: "Handles property disputes, banking litigation, tenancy & recovery matters.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/21052025/7F/48/B8/F2B2648D15D684DAF770610928_1747804144194.jpg?output-format=webp",
      name: "Er. Snehal Suresh Bhosale",
      desc: "Computer Engineer, Digital Evidence expert & BSA 2023 certificate specialist.",
    },
    {
      image:
        "https://image3.jdomni.in/banner/23062025/06/AC/60/A60DB8893FEF8FF49F7FC7445E_1750649932648.png?output-format=webp ",
      name: "Rushikesh Sunil Sawant",
      desc: "Law student assisting in office work, legal drafting & case management.",
    },
  ];
  const whyChooseUs = [
    {
      icon: Award,
      title: "Experienced Advocate",
      description:
        "Years of expertise in family law and criminal cases with proven track record.",
    },
    {
      icon: TrendingUp,
      title: "Fast & Efficient",
      description:
        "Quick legal action with timely case proceedings and updates.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description:
        "Affordable legal fees with transparent pricing and no hidden charges.",
    },
    {
      icon: Lock,
      title: "Confidential Advice",
      description:
        "Complete privacy and confidentiality maintained for all client matters.",
    },
  ];

  const caseTypes = [
    {
      title: "Family Law",
      description: "Divorce, Maintenance, Child Custody, Domestic Violence",
      icon: Heart,
    },
    {
      title: "Criminal Law",
      description: "Bail, 498A Defense, Criminal Cases, FIR Quashing",
      icon: Gavel,
    },
    {
      title: "Civil Law",
      description: "Property Disputes, Contract Matters, Recovery Cases",
      icon: Scale,
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Patil",
      case: "Divorce Case",
      rating: 5,
      text: "Advocate Kiran Murlidhar Ghadage handled my divorce case with great professionalism. The process was smooth and I got justice. Highly recommended!",
    },
    {
      name: "Sunita Deshmukh",
      case: "Maintenance Case",
      rating: 5,
      text: "Very helpful and supportive throughout the maintenance case. Got excellent results. Thank you for your dedicated service.",
    },
    {
      name: "Mohan Jadhav",
      case: "498A Case",
      rating: 5,
      text: "Expert handling of my 498A case. The advocate's knowledge and strategy helped me get relief. Grateful for the support.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      {/* <section className="relative bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <img
              src="https://image3.jdomni.in/banner/17052025/88/31/9C/0C3B53A31BFD14E0C16E23800D_1747461952986.jpg?output-format=webp"
              alt="Advocate Kiran Ghadage"
              className="w-48 h-48 rounded-full mb-6 shadow-lg"
            />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Advocate Kiran Ghadage
            </h1>
            <p className="text-xl md:text-2xl text-[#D4AF37] mb-4">
              Expert Legal Representation in Pandharpur
            </p>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Specializing in Family Law, Criminal Cases, Divorce, 498A,
              Domestic Violence & Maintenance Cases
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+919876543210">
                <Button className="bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold px-8 py-6 text-lg">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="bg-white text-[#0B3C5D] hover:bg-white/90 font-semibold px-8 py-6 text-lg border-2 border-white"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section> */}
      {/* <section className="relative bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center"> */}
      {/* Image */}
      {/* <div className="flex justify-center md:justify-start">
              <img
                src="https://image3.jdomni.in/banner/17052025/88/31/9C/0C3B53A31BFD14E0C16E23800D_1747461952986.jpg?output-format=webp"
                alt="Advocate Kiran Ghadage"
                className="w-90 h-90 rounded-full object-cover shadow-2xl border-4 border-white"
              />
            </div> */}

      {/* Text Content */}
      {/* <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Advocate Kiran Ghadage
              </h1>
              <p className="text-xl md:text-2xl text-[#D4AF37] mb-4">
                Expert Legal Representation in Pandharpur
              </p>
              <p className="text-lg md:text-xl text-white/90 mb-8">
                Specializing in Family Law, Criminal Cases, Divorce, 498A,
                Domestic Violence & Maintenance Cases
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+919876543210">
                  <Button className="bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold px-8 py-6 text-lg cursor-pointer">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                </a>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    className="bg-white text-[#0B3C5D] hover:bg-white/90 font-semibold px-8 py-6 text-lg border-2 border-white cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section> */}
      <section className="relative">
        <Slider {...settings}>
          {/* Slide 1 */}
          <div className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-10 md:py-20">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="flex justify-center">
                  <img
                    src="https://image3.jdomni.in/banner/17052025/88/31/9C/0C3B53A31BFD14E0C16E23800D_1747461952986.jpg"
                    className="w-72 h-72 rounded-full object-cover shadow-2xl border-4 border-white"
                  />
                </div>

                <div>
                  <h1 className="text-4xl font-bold mb-4">
                    Adv Kiran Murlidhar Ghadage
                  </h1>
                  <p className=" text-xl text-[#D4AF37] mb-2">
                    MBA.,LLB.,B.Com.,G.D.C.& A.
                    <p> Expert Legal Representation in Pandharpur </p>
                  </p>
                  <p className="mb-6">
                    Mr.Kiran Ghadage is a Senior Advocate of Our Offices. He has
                    B.Com and Bachelor of Laws degree from Pune in 2003. Adv
                    Kiran Ghadage is dedicated to the legal profession and
                    decades of impactful practice in legal filed with a vision
                    to provide diligent and proficient services to the corporate
                    and humankind.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 (IMPORTANT -  content) */}
          <div className="bg-gradient-to-r from-[#0d4d7a] to-[#0B3C5D] text-white py-10 md:py-17.5">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="flex justify-center">
                  <img
                    src="https://image3.jdomni.in/banner/17052025/12/72/D6/55288B02DB8BA2927900194345_1747458748300.png?output-format=webp"
                    className="w-72 h-72 rounded-full object-cover border-4 border-white"
                  />
                </div>

                <div>
                  <h1 className="text-4xl font-bold mb-4">
                    Adv Dhanashri Kiran Ghadage
                  </h1>
                  <p className="text-xl text-[#D4AF37] mb-2">
                    B.S.L.LLB, Notary Public Government Of India
                  </p>
                  <p className="mb-6">
                    {/* Senior Advocate with vast experience in Civil & Criminal
                    Law. Expert in negotiation, mediation & women's laws.
                    Lecturer and POSH committee member in multiple colleges at
                    Pandharpur. */}
                    Adv Dhanashri Kiran Ghadage is a Senior Advocate of Our
                    Offices. She has B.S.L.LL.B.degree, graduated from Kolhapur
                    University in 2002. Practicing as civil and criminal senior
                    advocate, also has skills in negotiation and mediation as
                    councilor.She is a lecturer and Speaker on women's laws and
                    handle cases relating to weaker sections of society and a
                    vast experience in lecturing to law college at Pandharpur
                    and as Member of POSH (Prevention of sexual harassment
                    policy at work place) Act in 5 colleges in Pandharpur.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          {/* Slide 3 - Services */}
          <div className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-10 md:py-9.5 flex items-center">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                Our Services
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Service 1 */}

                <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-[#D4AF37] mb-2">
                    <img
                      src="https://image3.jdomni.in/banner/17052025/EB/A8/74/741BF1618158AB71DF843A9C81_1747462068792.jpeg?output-format=webp"
                      className="w-30 h-30 rounded-full object-cover border-4 border-white mb-8 mx-auto"
                    />
                    E-Filing Services
                  </h3>
                  <p className="text-sm">
                    Contact us for E-Filing, E-Court, digitalization of courts,
                    and awareness services.
                  </p>
                </div>

                {/* Service 2 */}
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-[#D4AF37] mb-2">
                    <img
                      src="https://image3.jdomni.in/banner/17052025/47/86/53/0BC1C54748E06801FC7BC5A16C_1747452312601.jpg?output-format=webp"
                      className="w-30 h-30 rounded-full object-cover border-4 border-white mb-8 mx-auto"
                    />
                    Free Legal Aid
                  </h3>
                  <p className="text-sm">
                    Free legal aid services provided by Ai Pratishthan,
                    Pandharpur.
                    <br />
                    📞 7588975859
                    <br />
                    ✉️ aaiprtishthan@gmail.com
                  </p>
                </div>

                {/* Service 3 */}
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-[#D4AF37] mb-2">
                    <img
                      src="https://image3.jdomni.in/banner/17052025/D9/D0/20/613F1B28899095DB0808347B1E_1747462094525.png?output-format=webp"
                      className="w-30 h-30 rounded-full object-cover border-4 border-white mb-8 mx-auto"
                    />
                    Civil & Criminal Cases
                  </h3>
                  <p className="text-sm">
                    Assistance for property disputes, bail, Section 138, NDPS,
                    family disputes, land cases, road cases, and all types of
                    civil & criminal matters.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 4 */}
          {/* <div className="bg-[#0d4d7a] text-white py-20 md:py-32 text-center">
            <h2 className="text-4xl font-bold">Family Law Specialist</h2>
            <p className="mt-4">Divorce, Maintenance, Custody Cases</p>
          </div> */}

          {/* Slide 5 */}
          {/* <div className="bg-[#0B3C5D] text-white py-20 md:py-32 text-center">
            <h2 className="text-4xl font-bold">Trusted Legal Services</h2>
            <p className="mt-4">Serving Pandharpur & Nearby Areas</p>
          </div> */}
        </Slider>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Our Legal Services
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">
              Comprehensive legal services with expert representation and
              personalized attention to your case
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-6">
                About Advocate Kiran Murlidhar Ghadage
              </h2>
              <p className="text-[#666] mb-4 leading-relaxed">
                With extensive experience in family law and criminal cases,
                Advocate Kiran Murlidhar Ghadage has been serving clients in
                Pandharpur and surrounding areas with dedication and expertise.
              </p>
              <p className="text-[#666] mb-6 leading-relaxed">
                Specializing in divorce proceedings, 498A cases, domestic
                violence matters, and maintenance claims, our firm provides
                comprehensive legal solutions tailored to each client's unique
                situation.
              </p>
              <Link to="/about">
                <Button className="bg-[#0B3C5D] text-white hover:bg-[#0d4d7a] cursor-pointer">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            {/* <div className="bg-[#F5F5F5] p-8 rounded-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                    10+
                  </div>
                  <div className="text-[#0B3C5D]">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                    500+
                  </div>
                  <div className="text-[#0B3C5D]">Cases Handled</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                    95%
                  </div>
                  <div className="text-[#0B3C5D]">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                    100%
                  </div>
                  <div className="text-[#0B3C5D]">Client Satisfaction</div>
                </div>
              </div>
            </div> */}
            <div className="bg-[#F5F5F5] p-8 rounded-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">
                    {years}+
                  </div>
                  <div className="text-[#0B3C5D]">Years Experience</div>
                </div>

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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Why Choose Us
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">
              Your trusted legal partner for comprehensive legal solutions and
              dedicated representation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="font-semibold text-[#0B3C5D] mb-2">
                  {item.title}
                </h3>
                <p className="text-[#666] text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Types Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Practice Areas
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">
              Specialized legal expertise across multiple practice areas
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseTypes.map((caseType, index) => (
              <div
                key={index}
                className="bg-[#F5F5F5] p-8 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-[#D4AF37] rounded-lg flex items-center justify-center mb-4">
                  <caseType.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">
                  {caseType.title}
                </h3>
                <p className="text-[#666]">{caseType.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Office Advocates Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Our Office Advocates
            </h2>
            <p className="text-[#666] text-lg">
              Pandharpur, Mangalwedha, Sangola, Mohol, Barshi, Pune & Nearby
              Areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advocates.map((advocate, index) => (
              <div
                key={index}
                className="bg-[#F5F5F5] p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
              >
                <img
                  src={advocate.image}
                  alt={advocate.name}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-lg mx-auto mb-4 bg-[#D4AF37]"
                />
                {/* <div className="w-20 h-20 bg-[#D4AF37] text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  {advocate.name.charAt(4)}
                </div> */}

                <h3 className="text-lg font-semibold text-[#0B3C5D] mb-2">
                  {advocate.name}
                </h3>

                <p className="text-[#666] text-sm leading-relaxed">
                  {advocate.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Client Testimonials
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">
              Read what our satisfied clients have to say about our legal
              services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/testimonials">
              <Button
                variant="outline"
                className="border-[#0B3C5D] text-[#0B3C5D] hover:bg-[#0B3C5D] hover:text-white cursor-pointer"
              >
                View All Testimonials
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
