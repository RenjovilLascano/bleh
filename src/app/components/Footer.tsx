import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <span>Made with</span>
            <Heart className="h-4 w-4 fill-current" style={{ color: 'var(--bs-primary)' }} />
            <span>by Your Name</span>
          </div>
          <div className="text-gray-600 text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
