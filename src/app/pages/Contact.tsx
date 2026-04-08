import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { toast } from "sonner";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast.success("Message sent successfully! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-white/90">
            Get in touch for legal consultation and assistance
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-semibold text-[#0B3C5D] mb-2">Phone</h3>
              <a
                href="tel:+91 9422650565"
                className="text-[#666] hover:text-[#D4AF37] transition-colors"
              >
                +91 9422650565
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-semibold text-[#0B3C5D] mb-2">Email</h3>
              <a
                href="mailto:advocate@kiranghadage.com"
                className="text-[#666] hover:text-[#D4AF37] transition-colors text-sm"
              >
                advocate@kiranghadage.com
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-semibold text-[#0B3C5D] mb-2">Address</h3>
              <p className="text-[#666] text-sm">
                Pandharpur, Maharashtra, India
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="font-semibold text-[#0B3C5D] mb-2">
                Office Hours
              </h3>
              <p className="text-[#666] text-sm">Mon-Fri: 10AM - 6PM</p>
              <p className="text-[#666] text-sm">Sat: 10AM - 2PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="mt-2"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 9422650565"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    type="text"
                    placeholder="Subject of your inquiry"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Please describe your inquiry..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    required
                    rows={6}
                    className="mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#0B3C5D] text-white hover:bg-[#0d4d7a] py-6"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-6">
                Visit Our Office
              </h2>

              {/* Google Map Placeholder */}
              {/* <div className="bg-[#F5F5F5] rounded-lg overflow-hidden mb-6 h-64 flex items-center justify-center border border-[#0B3C5D]/10">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#D4AF37] mx-auto mb-2" />
                  <p className="text-[#666]">Map Location</p>
                  <p className="text-sm text-[#666]">Pandharpur, Maharashtra</p>
                </div>
              </div> */}
              <div className="rounded-lg overflow-hidden mb-6 h-64 border border-[#0B3C5D]/10">
                <iframe
                  src="https://www.google.com/maps?q=Kiran+Ghadage+Advocate+Pandharpur&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                ></iframe>
              </div>

              {/* Office Details */}
              <div className="bg-[#F5F5F5] p-6 rounded-lg border border-[#0B3C5D]/10">
                <h3 className="text-xl font-semibold text-[#0B3C5D] mb-4">
                  Office Details
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#0B3C5D]">Address</p>
                      <p className="text-[#666] text-sm">
                        Advocate Kiran Ghadage
                        <br />
                        Law Office, Pandharpur
                        <br />
                        Maharashtra, India - 413304
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#0B3C5D]">Phone</p>
                      <a
                        href="tel:+91 9422650565"
                        className="text-[#666] text-sm hover:text-[#D4AF37]"
                      >
                        +91 9422650565
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#0B3C5D]">Email</p>
                      <a
                        href="mailto:advocate@kiranghadage.com"
                        className="text-[#666] text-sm hover:text-[#D4AF37]"
                      >
                        advocate@kiranghadage.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#0B3C5D]">Office Hours</p>
                      <div className="text-[#666] text-sm">
                        <p>Monday - Friday: 10:00 AM - 6:00 PM</p>
                        <p>Saturday: 10:00 AM - 2:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Contact */}
              <div className="mt-6 bg-[#D4AF37]/10 border-2 border-[#D4AF37] p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-[#0B3C5D] mb-3">
                  Quick Contact via WhatsApp
                </h3>
                <p className="text-sm text-[#666] mb-4">
                  Get instant response to your queries on WhatsApp
                </p>
                <a
                  href="https://wa.me/+91 9422650565"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full bg-[#25D366] text-white hover:bg-[#20BD5A] cursor-pointer">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat on WhatsApp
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
