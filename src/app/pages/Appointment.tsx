// import { useState } from "react";
// import { Calendar, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
// import { Button } from "../components/ui/button";
// import { Input } from "../components/ui/input";
// import { Label } from "../components/ui/label";
// import { Textarea } from "../components/ui/textarea";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "../components/ui/select";
// import { toast } from "sonner";

// export function Appointment() {
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     caseType: "",
//     message: "",
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Mock form submission
//     toast.success("Appointment request submitted! We will contact you soon.");
//     setFormData({ name: "", phone: "", email: "", caseType: "", message: "" });
//   };

//   const handleChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const caseTypes = [
//     "Divorce",
//     "498A Case",
//     "Domestic Violence",
//     "Maintenance 125",
//     "Bail Application",
//     "Criminal Case",
//     "Other",
//   ];

//   return (
//     <div className="bg-white">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center gap-4 mb-4">
//             <Calendar className="w-12 h-12 text-[#D4AF37]" />
//             <div>
//               <h1 className="text-4xl md:text-5xl font-bold">
//                 Book Appointment
//               </h1>
//               <p className="text-xl text-white/90 mt-2">
//                 Schedule a consultation with Advocate Kiran Ghadage
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Appointment Form Section */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Form */}
//             <div className="lg:col-span-2">
//               <div className="bg-white border border-[#0B3C5D]/10 rounded-lg p-8 shadow-lg">
//                 <h2 className="text-2xl font-bold text-[#0B3C5D] mb-6">
//                   Request Consultation
//                 </h2>
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <div>
//                     <Label htmlFor="name">Full Name *</Label>
//                     <Input
//                       id="name"
//                       type="text"
//                       placeholder="Enter your full name"
//                       value={formData.name}
//                       onChange={(e) => handleChange("name", e.target.value)}
//                       required
//                       className="mt-2"
//                     />
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                       <Label htmlFor="phone">Phone Number *</Label>
//                       <Input
//                         id="phone"
//                         type="tel"
//                         placeholder="+91 94226 50565"
//                         value={formData.phone}
//                         onChange={(e) => handleChange("phone", e.target.value)}
//                         required
//                         className="mt-2"
//                       />
//                     </div>

//                     <div>
//                       <Label htmlFor="email">Email Address</Label>
//                       <Input
//                         id="email"
//                         type="email"
//                         placeholder="your@email.com"
//                         value={formData.email}
//                         onChange={(e) => handleChange("email", e.target.value)}
//                         className="mt-2"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <Label htmlFor="caseType">Case Type *</Label>
//                     <Select
//                       value={formData.caseType}
//                       onValueChange={(value) => handleChange("caseType", value)}
//                     >
//                       <SelectTrigger className="mt-2">
//                         <SelectValue placeholder="Select case type" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         {caseTypes.map((type) => (
//                           <SelectItem key={type} value={type}>
//                             {type}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div>
//                     <Label htmlFor="message">Case Details / Message</Label>
//                     <Textarea
//                       id="message"
//                       placeholder="Please provide brief details about your case..."
//                       value={formData.message}
//                       onChange={(e) => handleChange("message", e.target.value)}
//                       rows={5}
//                       className="mt-2"
//                     />
//                   </div>

//                   <Button
//                     type="submit"
//                     className="w-full bg-[#0B3C5D] text-white hover:bg-[#0d4d7a] py-6 cursor-pointer"
//                   >
//                     Submit Appointment Request
//                   </Button>
//                 </form>

//                 <div className="mt-6 p-4 bg-[#F5F5F5] rounded-lg">
//                   <p className="text-sm text-[#666]">
//                     <strong>Note:</strong> All information provided is
//                     confidential. We will contact you within 24 hours to confirm
//                     your appointment.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Contact Info Sidebar */}
//             <div className="space-y-6">
//               {/* Quick Contact */}
//               <div className="bg-[#0B3C5D] text-white p-6 rounded-lg">
//                 <h3 className="text-xl font-semibold mb-4">Quick Contact</h3>
//                 <div className="space-y-4">
//                   <a
//                     href="tel:+919876543210"
//                     className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
//                   >
//                     <Phone className="w-5 h-5 text-[#D4AF37]" />
//                     <div>
//                       <div className="text-xs text-white/70">Call Now</div>
//                       <div className="font-medium">+91 9225850565</div>
//                     </div>
//                   </a>

//                   <a
//                     href="https://wa.me/919422650565"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
//                   >
//                     <MessageCircle className="w-5 h-5 text-[#D4AF37]" />
//                     <div>
//                       <div className="text-xs text-white/70">WhatsApp</div>
//                       <div className="font-medium">+91 9422650565</div>
//                     </div>
//                   </a>

//                   <a
//                     href="mailto:advocate@kiranghadage.com"
//                     className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
//                   >
//                     <Mail className="w-5 h-5 text-[#D4AF37]" />
//                     <div>
//                       <div className="text-xs text-white/70">Email</div>
//                       <div className="font-medium text-sm">
//                         advocate@kiranghadage.com
//                       </div>
//                     </div>
//                   </a>
//                 </div>
//               </div>

//               {/* Office Hours */}
//               <div className="bg-[#F5F5F5] p-6 rounded-lg border border-[#0B3C5D]/10">
//                 <h3 className="text-xl font-semibold text-[#0B3C5D] mb-4">
//                   Office Hours
//                 </h3>
//                 <div className="space-y-2 text-sm">
//                   <div className="flex justify-between">
//                     <span className="text-[#666]">Monday - Friday</span>
//                     <span className="font-medium text-[#0B3C5D]">
//                       10:00 AM - 6:00 PM
//                     </span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-[#666]">Saturday</span>
//                     <span className="font-medium text-[#0B3C5D]">
//                       10:00 AM - 2:00 PM
//                     </span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-[#666]">Sunday</span>
//                     <span className="font-medium text-[#0B3C5D]">Closed</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Location */}
//               <div className="bg-[#F5F5F5] p-6 rounded-lg border border-[#0B3C5D]/10">
//                 <h3 className="text-xl font-semibold text-[#0B3C5D] mb-4">
//                   Office Location
//                 </h3>
//                 <div className="flex gap-3">
//                   <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
//                   <div className="text-sm text-[#666]">
//                     <p>Advocate Kiran Ghadage</p>
//                     <p>Law Office</p>
//                     <p>Pandharpur, Maharashtra</p>
//                     <p>India - 413304</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Emergency */}
//               <div className="bg-[#D4AF37]/10 border-2 border-[#D4AF37] p-6 rounded-lg">
//                 <h3 className="text-lg font-semibold text-[#0B3C5D] mb-2">
//                   Emergency Legal Help?
//                 </h3>
//                 <p className="text-sm text-[#666] mb-3">
//                   For urgent matters, please call directly for immediate
//                   assistance.
//                 </p>
//                 <a href="tel:+919222650565">
//                   <Button className="w-full bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] cursor-pointer">
//                     Call Now
//                   </Button>
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

import { useState } from "react";
import emailjs from "emailjs-com";
import { Calendar, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { toast } from "sonner";

export function Appointment() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    caseType: "",
    message: "",
  });

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   emailjs.send(
  //     "service_lkntefu", // 👉 EmailJS Service ID
  //     "template_b6gyf6c", // 👉 Template ID
  //     formData,
  //     "X271SfOKqlV04r3cF", // 👉 Public Key
  //   );
  //   emailjs
  //     .send(
  //       "service_lkntefu",
  //       "template_66zsfxd",
  //       formData,
  //       "X271SfOKqlV04r3cF",
  //     )
  //     .then(() => {
  //       toast.success("Appointment Booked & Email Sent ✅");

  //       setFormData({
  //         name: "",
  //         phone: "",
  //         email: "",
  //         caseType: "",
  //         message: "",
  //       });

  //       setLoading(false);
  //     })
  //     .catch(() => {
  //       toast.error("Failed to send appointment ❌");
  //       setLoading(false);
  //     });
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      caseType: formData.caseType,
      message: formData.message,
    };

    try {
      // ✅ Admin Mail
      await emailjs.send(
        "service_lkntefu",
        "template_b6gyf6c",
        data,
        "X271SfOKqlV04r3cF",
      );

      // ✅ Client Mail
      await emailjs.send(
        "service_lkntefu",
        "template_66zsfxd",
        data,
        "X271SfOKqlV04r3cF",
      );

      toast.success("Appointment Booked & Email Sent ✅");

      setFormData({
        name: "",
        phone: "",
        email: "",
        caseType: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send appointment ❌");
    }

    setLoading(false);
  };
  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const caseTypes = [
    "Divorce",
    "498A Case",
    "Domestic Violence",
    "Maintenance 125",
    "Bail Application",
    "Criminal Case",
    "Other",
    // "Property & Land Disputes – जमीन व मालमत्ता विवाद",
    // "Family Disputes – कौटुंबिक वादी/वारसा विवाद",
    // "Consumer Cases – ग्राहक संरक्षण/Consumer Forum",
    // "Traffic & Motor Vehicle Cases – RTO, challan, accident claims",
    // "Cyber Crimes – Online fraud, hacking, social media abuse",
    // "Employment & Labour Cases – Employee disputes, salary, PF, retrenchment",
    // "Cheque Bounce / Financial Cases – Negotiable Instruments Act, loan disputes",
    // "Civil Litigation – General civil cases",
    // "Child Custody & Adoption Cases – बाल हक्क, पालनपोषण व गोद घेणे",
    // "Legal Drafting & Documentation – Agreements, power of attorney, wills",
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <Calendar className="w-12 h-12 text-[#D4AF37]" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold">
                Book Appointment
              </h1>
              <p className="text-xl text-white/90 mt-2">
                Schedule a consultation with Advocate Kiran Ghadage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-[#0B3C5D]/10 rounded-lg p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-[#0B3C5D] mb-6">
                  Request Consultation
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label>Full Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <Label>Phone *</Label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label>Email</Label>
                      <Input
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Case Type *</Label>
                    <Select
                      value={formData.caseType}
                      onValueChange={(value) => handleChange("caseType", value)}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select case type" />
                      </SelectTrigger>
                      <SelectContent>
                        {caseTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Message</Label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0B3C5D] text-white py-6 cursor-pointer"
                  >
                    {loading ? "Sending..." : "Submit Appointment Request"}
                  </Button>
                </form>
              </div>
            </div>

            {/* Sidebar same ठेवा */}
            {/* (तुमचा existing sidebar code change करू नका) */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <div className="bg-[#0B3C5D] text-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <div className="text-xs text-white/70">Call Now</div>
                      <div className="font-medium">+91 9225850565</div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919422650565"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <div className="text-xs text-white/70">WhatsApp</div>
                      <div className="font-medium">+91 9422650565</div>
                    </div>
                  </a>

                  <a
                    href="mailto:advocate@kiranghadage.com"
                    className="flex items-center gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <div className="text-xs text-white/70">Email</div>
                      <div className="font-medium text-sm">
                        advocate@kiranghadage.com
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-[#F5F5F5] p-6 rounded-lg border border-[#0B3C5D]/10">
                <h3 className="text-xl font-semibold text-[#0B3C5D] mb-4">
                  Office Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#666]">Monday - Friday</span>
                    <span className="font-medium text-[#0B3C5D]">
                      10:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666]">Saturday</span>
                    <span className="font-medium text-[#0B3C5D]">
                      10:00 AM - 2:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666]">Sunday</span>
                    <span className="font-medium text-[#0B3C5D]">Closed</span>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-[#F5F5F5] p-6 rounded-lg border border-[#0B3C5D]/10">
                <h3 className="text-xl font-semibold text-[#0B3C5D] mb-4">
                  Office Location
                </h3>
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                  <div className="text-sm text-[#666]">
                    <p>Advocate Kiran Ghadage</p>
                    <p>Law Office</p>
                    <p>Pandharpur, Maharashtra</p>
                    <p>India - 413304</p>
                  </div>
                </div>
              </div>

              {/* Emergency */}
              <div className="bg-[#D4AF37]/10 border-2 border-[#D4AF37] p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-[#0B3C5D] mb-2">
                  Emergency Legal Help?
                </h3>
                <p className="text-sm text-[#666] mb-3">
                  For urgent matters, please call directly for immediate
                  assistance.
                </p>
                <a href="tel:+919222650565">
                  <Button className="w-full bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] cursor-pointer">
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
