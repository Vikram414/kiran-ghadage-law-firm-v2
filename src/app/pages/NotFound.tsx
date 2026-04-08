import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";

export function NotFound() {
  return (
    <div className="min-h-[70vh] bg-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-[#D4AF37] mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-[#666] mb-8">
            The page you are looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button className="bg-[#0B3C5D] text-white hover:bg-[#0d4d7a] px-8 py-6">
              <Home className="w-5 h-5 mr-2" />
              Go to Homepage
            </Button>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="border-2 border-[#0B3C5D] text-[#0B3C5D] px-8 py-3 rounded-lg hover:bg-[#0B3C5D] hover:text-white transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-2 inline" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
