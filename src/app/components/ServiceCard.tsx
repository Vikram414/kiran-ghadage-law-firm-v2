import { Link } from "react-router";
import { LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  link,
}: ServiceCardProps) {
  return (
    <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-[#0B3C5D]/10">
      <CardHeader>
        <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-4">
          <Icon className="w-7 h-7 text-[#D4AF37]" />
        </div>
        <CardTitle className="text-[#0B3C5D]">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-[#333333]">
          {description}
        </CardDescription>
      </CardContent>
      <CardFooter>
        <Link to={link} className="w-full">
          <Button
            variant="outline"
            className="w-full border-[#0B3C5D] text-[#0B3C5D] hover:bg-[#0B3C5D] hover:text-white cursor-pointer"
          >
            Read More
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
