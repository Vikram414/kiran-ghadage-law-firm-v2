import { Link } from "react-router";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  showButtons?: boolean;
}

export function CTASection({
  title = "Need Legal Assistance?",
  subtitle = "Book a consultation with Advocate Kiran Ghadage today. Get expert legal advice for your case.",
  showButtons = true,
}: CTASectionProps) {
  return (
    <section className="bg-gradient-to-r from-[#0B3C5D] to-[#0d4d7a] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {title}
        </h2>
        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
          {subtitle}
        </p>
        {showButtons && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appointment">
              <Button className="bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold px-8 py-6 text-lg cursor-pointer">
                Book Appointment
              </Button>
            </Link>
            <a href="tel:+91 9422650565">
              <Button
                variant="outline"
                className="bg-white text-[#0B3C5D] hover:bg-white/90 font-semibold px-8 py-6 text-lg border-2 border-white cursor-pointer"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
            </a>
            <a
              href="https://wa.me/9422650565"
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
        )}
      </div>
    </section>
  );
}
