// import { GraduationCap, Briefcase, Scale, Award } from "lucide-react";
// import { CTASection } from "../components/CTASection";

// export function About() {
//   const timeline = [
//     {
//       year: "2013",
//       title: "Started Legal Practice",
//       description: "Began practicing law in Pandharpur District Court",
//     },
//     {
//       year: "2015",
//       title: "Family Law Specialization",
//       description: "Specialized in family law and domestic cases",
//     },
//     {
//       year: "2018",
//       title: "Expanded Practice",
//       description: "Extended services to criminal and civil law matters",
//     },
//     {
//       year: "2020",
//       title: "Senior Advocate",
//       description: "Recognized as senior advocate with 500+ successful cases",
//     },
//   ];

//   const courts = [
//     "District Court, Pandharpur",
//     "Family Court, Solapur",
//     "Sessions Court, Solapur",
//     "High Court, Bombay",
//   ];

//   return (
//     <div className="bg-white">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4">About Advocate Kiran Ghadage</h1>
//           <p className="text-xl text-white/90">Your Trusted Legal Partner in Pandharpur</p>
//         </div>
//       </section>

//       {/* Introduction */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">Professional Background</h2>
//               <p className="text-[#666] mb-4 leading-relaxed">
//                 Advocate Kiran Ghadage is a dedicated legal professional with over 10 years of experience in providing expert legal representation in Pandharpur, Maharashtra. With a deep commitment to justice and client satisfaction, our firm has successfully handled hundreds of cases across various legal domains.
//               </p>
//               <p className="text-[#666] mb-4 leading-relaxed">
//                 Our practice focuses on family law, criminal defense, and civil matters, with particular expertise in divorce proceedings, 498A cases, domestic violence matters, maintenance claims, and bail applications. We understand the sensitive nature of family disputes and criminal cases, and approach each case with professionalism, empathy, and strategic legal expertise.
//               </p>
//               <p className="text-[#666] leading-relaxed">
//                 We believe in providing personalized legal solutions tailored to each client's unique circumstances, ensuring transparent communication, affordable fees, and dedicated representation throughout the legal process.
//               </p>
//             </div>
//             <div className="grid grid-cols-2 gap-6">
//               <div className="bg-[#F5F5F5] p-6 rounded-lg text-center">
//                 <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Briefcase className="w-8 h-8 text-white" />
//                 </div>
//                 <div className="text-3xl font-bold text-[#0B3C5D] mb-2">10+</div>
//                 <div className="text-[#666]">Years Experience</div>
//               </div>
//               <div className="bg-[#F5F5F5] p-6 rounded-lg text-center">
//                 <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Scale className="w-8 h-8 text-white" />
//                 </div>
//                 <div className="text-3xl font-bold text-[#0B3C5D] mb-2">500+</div>
//                 <div className="text-[#666]">Cases Handled</div>
//               </div>
//               <div className="bg-[#F5F5F5] p-6 rounded-lg text-center">
//                 <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Award className="w-8 h-8 text-white" />
//                 </div>
//                 <div className="text-3xl font-bold text-[#0B3C5D] mb-2">95%</div>
//                 <div className="text-[#666]">Success Rate</div>
//               </div>
//               <div className="bg-[#F5F5F5] p-6 rounded-lg text-center">
//                 <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
//                   <GraduationCap className="w-8 h-8 text-white" />
//                 </div>
//                 <div className="text-3xl font-bold text-[#0B3C5D] mb-2">LLB</div>
//                 <div className="text-[#666]">Law Degree</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Experience Timeline */}
//       <section className="py-16 bg-[#F5F5F5]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-12 text-center">
//             Professional Journey
//           </h2>
//           <div className="relative">
//             <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#D4AF37] hidden md:block"></div>
//             <div className="space-y-12">
//               {timeline.map((item, index) => (
//                 <div
//                   key={index}
//                   className={`relative flex items-center ${
//                     index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
//                   }`}
//                 >
//                   <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
//                     <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
//                       <div className="text-[#D4AF37] font-bold text-xl mb-2">{item.year}</div>
//                       <h3 className="text-xl font-semibold text-[#0B3C5D] mb-2">{item.title}</h3>
//                       <p className="text-[#666]">{item.description}</p>
//                     </div>
//                   </div>
//                   <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#D4AF37] rounded-full border-4 border-white hidden md:block"></div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Education */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
//             <div>
//               <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">Education & Qualifications</h2>
//               <div className="space-y-4">
//                 <div className="flex gap-4">
//                   <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <GraduationCap className="w-6 h-6 text-[#D4AF37]" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-[#0B3C5D]">Bachelor of Law (LLB)</h3>
//                     <p className="text-[#666]">University of Pune</p>
//                   </div>
//                 </div>
//                 <div className="flex gap-4">
//                   <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Award className="w-6 h-6 text-[#D4AF37]" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-[#0B3C5D]">Enrolled Advocate</h3>
//                     <p className="text-[#666]">Bar Council of Maharashtra & Goa</p>
//                   </div>
//                 </div>
//                 <div className="flex gap-4">
//                   <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Briefcase className="w-6 h-6 text-[#D4AF37]" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-[#0B3C5D]">Specialized Training</h3>
//                     <p className="text-[#666]">Family Law & Criminal Defense</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Court Experience */}
//             <div>
//               <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">कोर्ट Experience</h2>
//               <p className="text-[#666] mb-6">
//                 Practiced extensively in various courts across Maharashtra, representing clients with dedication and achieving favorable outcomes.
//               </p>
//               <div className="bg-[#F5F5F5] p-6 rounded-lg">
//                 <h3 className="font-semibold text-[#0B3C5D] mb-4">Courts of Practice:</h3>
//                 <ul className="space-y-3">
//                   {courts.map((court, index) => (
//                     <li key={index} className="flex items-center gap-3">
//                       <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
//                       <span className="text-[#666]">{court}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <CTASection />
//     </div>
//   );
// }

import {
  GraduationCap,
  Briefcase,
  Scale,
  Award,
  Target,
  Eye,
  BookOpen,
  Trophy,
} from "lucide-react";
import { CTASection } from "../components/CTASection";

export function About() {
  const timeline = [
    {
      year: "2003",
      title: "Started Legal Practice",
      description: "Began practicing law in Pandharpur District Court",
    },
    {
      year: "2015",
      title: "Family Law Specialization",
      description: "Specialized in family law and domestic cases",
    },
    {
      year: "2018",
      title: "Expanded Practice",
      description: "Extended services to criminal and civil law matters",
    },
    {
      year: "2020",
      title: "Senior Advocate",
      description: "Recognized as senior advocate with 500+ successful cases",
    },
  ];

  const courts = [
    "District Court, Pandharpur",
    "Family Court, Solapur",
    "Sessions Court, Solapur",
    "High Court, Bombay",
  ];

  const expertise = [
    "Family Law & Matrimonial Disputes",
    "Criminal Defense & Bail Matters",
    "Domestic Violence Cases",
    "Maintenance & Alimony Claims",
    "498A IPC Defense",
    "Child Custody & Guardianship",
    "Divorce Proceedings (Mutual & Contested)",
    "FIR Quashing & Criminal Appeals",
  ];

  const achievements = [
    "Successfully handled 500+ cases across various legal domains",
    "95% success rate in family law matters",
    "Recognized for excellence in criminal defense",
    "Expert in handling sensitive domestic violence cases",
    "Regular appearance in Bombay High Court",
    "Member of Bar Council of Maharashtra & Goa",
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      {/* <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="https://image3.jdomni.in/banner/17052025/71/6E/A4/016F8072A461DB4542624C3DCC_1747462537424.png?output-format=webp"
            alt="Advocate Kiran Ghadage"
            className="w-48 h-48  mb-6 shadow-lg"
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Advocate Kiran Ghadage
          </h1>
          <p className="text-xl text-white/90">
            Your Trusted Legal Partner in Pandharpur
          </p>
        </div>
      </section> */}
      <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div>
              <img
                src="https://image3.jdomni.in/banner/17052025/71/6E/A4/016F8072A461DB4542624C3DCC_1747462537424.png?output-format=webp"
                alt="Advocate Kiran Ghadage"
                className="w-full h-full rounded object-cover shadow-lg"
              />
            </div>

            {/* Text */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
              <p className="text-xl text-white/90">
                Adv.Kiran Murlidhar Ghadage and Adv.Dhanashri Kiran Ghadage @
                Pandharpur We are practicing since 2002-2003 as an Advocate at
                Solapur District Pandharapur, Mangalwedha, Mohol, Barshi,
                Sangola, Solapur etc We facilitates the provisions of advance
                digital legal work in various Civil as well as criminal Cases
                with high technological advancements from our Pandharpur Office
                to all other locations of Maharashtra through e-filing and Video
                Conferencing(VC). We are committing our-self continuously to
                develop according to new technology to meet our client's needs
                and provide convenient solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Profile Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">
                Professional Profile
              </h2>
              <div className="space-y-4 text-[#666] leading-relaxed">
                <p>
                  Advocate Kiran Ghadage is a distinguished legal professional
                  with over 10 years of dedicated experience in providing expert
                  legal representation across family law, criminal defense, and
                  civil matters. Based in Pandharpur, Maharashtra, the practice
                  has earned a reputation for excellence, integrity, and
                  unwavering commitment to client advocacy.
                </p>
                <p>
                  With a deep understanding of the complexities involved in
                  family disputes and criminal proceedings, Advocate Kiran
                  Ghadage approaches each case with a blend of legal expertise,
                  strategic thinking, and genuine empathy for clients facing
                  challenging life situations. The practice specializes in
                  sensitive matters including divorce proceedings, 498A defense,
                  domestic violence cases, maintenance claims, and bail
                  applications.
                </p>
                <p>
                  Throughout the years, the firm has successfully represented
                  hundreds of clients in district courts, family courts,
                  sessions courts, and the Bombay High Court. Known for
                  transparent communication, affordable legal fees, and
                  dedicated representation, Advocate Kiran Ghadage has built
                  lasting relationships with clients based on trust and
                  successful outcomes.
                </p>
                <p>
                  The practice philosophy centers on providing accessible
                  justice to all, ensuring that every client receives
                  personalized attention, thorough case preparation, and
                  vigorous representation in court. Whether handling contested
                  divorce proceedings, defending against criminal charges, or
                  securing maintenance rights, the focus remains on achieving
                  the best possible outcome for each client.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#F5F5F5] p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-[#0B3C5D] mb-2">
                  10+
                </div>
                <div className="text-[#666]">Years Experience</div>
              </div>
              <div className="bg-[#F5F5F5] p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Scale className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-[#0B3C5D] mb-2">
                  500+
                </div>
                <div className="text-[#666]">Cases Handled</div>
              </div>
              <div className="bg-[#F5F5F5] p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-[#0B3C5D] mb-2">
                  95%
                </div>
                <div className="text-[#666]">Success Rate</div>
              </div>
              <div className="bg-[#F5F5F5] p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-[#0B3C5D] mb-2">
                  100%
                </div>
                <div className="text-[#666]">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-[#0B3C5D]">
                  Our Mission
                </h2>
              </div>
              <p className="text-[#666] leading-relaxed mb-4">
                To provide accessible, affordable, and excellent legal
                representation to individuals and families facing legal
                challenges. We are committed to upholding justice, protecting
                client rights, and delivering personalized legal solutions with
                integrity, professionalism, and compassion.
              </p>
              <p className="text-[#666] leading-relaxed">
                Our mission is to be a trusted advocate for those navigating
                complex family law matters, criminal proceedings, and civil
                disputes, ensuring that every client receives expert guidance,
                transparent communication, and dedicated representation
                throughout their legal journey.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-[#0B3C5D]">
                  Our Vision
                </h2>
              </div>
              <p className="text-[#666] leading-relaxed mb-4">
                To be recognized as the leading legal advocate in Pandharpur and
                surrounding regions for family law and criminal defense, known
                for excellence in legal representation, client satisfaction, and
                positive case outcomes.
              </p>
              <p className="text-[#666] leading-relaxed">
                We envision a practice where every individual, regardless of
                their background or circumstances, has access to quality legal
                services and the opportunity to achieve justice. We strive to
                build lasting relationships with our clients and contribute
                positively to the legal community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Qualifications */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Education & Qualifications
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">
              Strong academic foundation and professional credentials
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F5F5F5] p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">
                Bachelor of Law (LLB)
              </h3>
              <p className="text-[#666] mb-2">University of Pune</p>
              <p className="text-sm text-[#666]">
                Completed comprehensive legal education with focus on Indian
                Penal Code, Criminal Procedure Code, and Family Law.
              </p>
            </div>

            <div className="bg-[#F5F5F5] p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">
                Bar Council Enrollment
              </h3>
              <p className="text-[#666] mb-2">
                Bar Council of Maharashtra & Goa
              </p>
              <p className="text-sm text-[#666]">
                Officially enrolled advocate with license to practice in all
                courts of Maharashtra and Goa.
              </p>
            </div>

            <div className="bg-[#F5F5F5] p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">
                Specialized Training
              </h3>
              <p className="text-[#666] mb-2">Family Law & Criminal Defense</p>
              <p className="text-sm text-[#666]">
                Advanced training and continuous education in family law
                litigation and criminal defense strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Areas of Expertise */}
            <div>
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">
                Areas of Expertise
              </h2>
              <div className="space-y-3">
                {expertise.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm"
                  >
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full flex-shrink-0"></div>
                    <span className="text-[#666]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">
                Achievements & Recognition
              </h2>
              <div className="space-y-3">
                {achievements.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm"
                  >
                    <Trophy className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-[#666]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-12 text-center">
            Professional Journey
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#D4AF37] hidden md:block"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
                  >
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                      <div className="text-[#D4AF37] font-bold text-xl mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-[#0B3C5D] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[#666]">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#D4AF37] rounded-full border-4 border-white hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Court Experience */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6 text-center">
              Court Experience
            </h2>
            <p className="text-[#666] mb-8 text-center leading-relaxed">
              Extensive experience practicing in various courts across
              Maharashtra, representing clients with dedication and achieving
              favorable outcomes in complex legal matters.
            </p>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="font-semibold text-[#0B3C5D] mb-6 text-lg">
                Courts of Practice:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {courts.map((court, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-[#F5F5F5] rounded-lg"
                  >
                    <Scale className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="text-[#666]">{court}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}
