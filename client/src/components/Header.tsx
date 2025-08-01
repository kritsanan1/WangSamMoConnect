import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoPath from "@assets/logo_1754050452815.png";

export default function Header() {
  const { isAuthenticated, user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "หน้าแรก", href: "#" },
    { name: "หางาน", href: "#" },
    { name: "โพสต์งาน", href: "#" },
    { name: "เกี่ยวกับเรา", href: "#" },
    { name: "ท่องเที่ยว", href: "#" },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-primary/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center">
              <img src={logoPath} alt="Logo" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-dark">ที่นี่วังสามหมอ</h1>
              <p className="text-xs text-text-light">Tour Der Wang</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-text-dark hover:text-accent font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span className="hidden sm:block text-text-dark font-medium">
                  สวัสดี {user?.firstName}
                </span>
                <Button
                  variant="outline"
                  onClick={() => (window.location.href = "/api/logout")}
                >
                  ออกจากระบบ
                </Button>
              </div>
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="hidden sm:block text-text-dark hover:text-accent"
                  onClick={() => (window.location.href = "/api/login")}
                >
                  เข้าสู่ระบบ
                </Button>
                <Button
                  className="bg-gradient-to-r from-secondary to-accent text-white hover:shadow-lg"
                  onClick={() => (window.location.href = "/api/login")}
                >
                  สมัครสมาชิก
                </Button>
              </>
            )}
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block text-text-dark hover:text-accent font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
