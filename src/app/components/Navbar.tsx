import { Link, useLocation } from "react-router";
import { Scale, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-[#0B3C5D] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <div className="bg-[#D4AF37] p-2 rounded-lg">
              <Scale className="w-8 h-8 text-[#0B3C5D]" />
            </div>
            <div>
              <div className="font-semibold text-lg">Advocate</div>
              <div className="text-[#D4AF37] font-bold text-sm">
                Kiran Murlidhar Ghadage (MBA.,LLB.,G.D.C.& A.)
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors hover:text-[#D4AF37] ${
                  isActive(link.path) ? "text-[#D4AF37] font-medium" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/appointment">
              <Button className="bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold cursor-pointer">
                Book Appointment
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B3C5D] border-t border-[#D4AF37]/20">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-2 transition-colors hover:text-[#D4AF37] ${
                  isActive(link.path) ? "text-[#D4AF37] font-medium" : ""
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/appointment" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

// import { Link, useLocation } from "react-router";
// import { Scale, Menu, X } from "lucide-react";
// import { Button } from "./ui/button";
// import { useState } from "react";

// export function Navbar() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [language, setLanguage] = useState<"en" | "mr">("en"); // Default English
//   const location = useLocation();

//   const navLinks = [
//     { name: { en: "Home", mr: "मुख्य पृष्ठ" }, path: "/" },
//     { name: { en: "About", mr: "आमच्या बद्दल" }, path: "/about" },
//     { name: { en: "Services", mr: "सेवा" }, path: "/services" },
//     {
//       name: { en: "Testimonials", mr: "मुव्हक्किलांचे अनुभव" },
//       path: "/testimonials",
//     },
//     { name: { en: "FAQ", mr: "सामान्य प्रश्न" }, path: "/faq" },
//     { name: { en: "Contact", mr: "संपर्क" }, path: "/contact" },
//   ];

//   const isActive = (path: string) => {
//     if (path === "/") {
//       return location.pathname === "/";
//     }
//     return location.pathname.startsWith(path);
//   };

//   const toggleLanguage = () => {
//     setLanguage(language === "en" ? "mr" : "en");
//   };

//   return (
//     <nav className="bg-[#0B3C5D] text-white sticky top-0 z-50 shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-20">
//           {/* Logo */}
//           <Link
//             to="/"
//             className="flex items-center gap-2 hover:opacity-90 transition-opacity"
//           >
//             <div className="bg-[#D4AF37] p-2 rounded-lg">
//               <Scale className="w-8 h-8 text-[#0B3C5D]" />
//             </div>
//             <div>
//               <div className="font-semibold text-lg">Advocate</div>
//               <div className="text-[#D4AF37] font-bold text-sm">
//                 Kiran Murlidhar Ghadage(MBA.,LLB.,G.D.C.& A.)
//               </div>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 to={link.path}
//                 className={`transition-colors hover:text-[#D4AF37] ${
//                   isActive(link.path) ? "text-[#D4AF37] font-medium" : ""
//                 }`}
//               >
//                 {link.name[language]}
//               </Link>
//             ))}
//             <Link to="/appointment">
//               <Button className="bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold">
//                 {language === "en" ? "Book Appointment" : "अपॉइंटमेंट बुक करा"}
//               </Button>
//             </Link>

//             {/* Language Toggle */}
//             <Button
//               className="ml-4 bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold"
//               onClick={toggleLanguage}
//             >
//               {language === "en" ? "मराठी" : "English"}
//             </Button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden p-2"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             aria-label="Toggle menu"
//           >
//             {mobileMenuOpen ? (
//               <X className="w-6 h-6" />
//             ) : (
//               <Menu className="w-6 h-6" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-[#0B3C5D] border-t border-[#D4AF37]/20">
//           <div className="px-3 py-3 space-y-2">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 to={link.path}
//                 className={`block py-2 transition-colors hover:text-[#D4AF37] ${
//                   isActive(link.path) ? "text-[#D4AF37] font-medium" : ""
//                 }`}
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 {link.name[language]}
//               </Link>
//             ))}
//             <Link to="/appointment" onClick={() => setMobileMenuOpen(false)}>
//               <Button className="w-full bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold">
//                 {language === "en" ? "Book Appointment" : "अपॉइंटमेंट बुक करा"}
//               </Button>
//             </Link>

//             {/* Language Toggle */}
//             <Button
//               className=" mt-1 bg-[#D4AF37] text-[#0B3C5D] hover:bg-[#C4A027] font-semibold"
//               onClick={toggleLanguage}
//             >
//               {language === "en" ? "Ma" : "Eng"}
//             </Button>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }
