import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface TestimonialCardProps {
  name: string;
  case: string;
  rating: number;
  text: string;
}

export function TestimonialCard({ name, case: caseType, rating, text }: TestimonialCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow border-[#0B3C5D]/10">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="bg-[#D4AF37]/10 p-3 rounded-full">
            <Quote className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-[#0B3C5D]">{name}</h4>
            <p className="text-sm text-[#666]">{caseType}</p>
          </div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < rating ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-[#333] text-sm leading-relaxed">{text}</p>
      </CardContent>
    </Card>
  );
}
