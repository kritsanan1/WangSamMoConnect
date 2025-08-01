import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Menu, 
  X, 
  Bell, 
  Search, 
  User, 
  MapPin, 
  MessageCircle,
  Briefcase,
  Heart,
  Settings,
  LogOut,
  Home
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

interface MobileHeaderProps {
  onMenuToggle?: () => void;
  showLocation?: boolean;
}

export default function MobileHeader({ onMenuToggle, showLocation = true }: MobileHeaderProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notifications] = useState(3);
  const { user, isAuthenticated } = useAuth();

  const menuItems = [
    { icon: Home, label: "หน้าหลัก", href: "/" },
    { icon: Search, label: "ค้นหางาน", href: "/jobs" },
    { icon: Briefcase, label: "งานของฉัน", href: "/my-jobs", badge: 2 },
    { icon: Heart, label: "งานที่บันทึก", href: "/saved-jobs" },
    { icon: MessageCircle, label: "แชท", href: "/chat", badge: 5 },
    { icon: User, label: "โปรไฟล์", href: "/profile" },
    { icon: Settings, label: "ตั้งค่า", href: "/settings" },
  ];

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
    onMenuToggle?.();
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-gradient-to-r from-primary via-secondary to-accent shadow-lg">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left: Menu + Logo */}
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMobileMenu}
                className="p-2 text-white hover:bg-white/20"
              >
                <Menu className="w-6 h-6" />
              </Button>
              
              <div className="flex flex-col">
                <h1 className="text-white font-bold text-lg leading-tight">วังสามหมอ</h1>
                <span className="text-white/80 text-xs">Tour Der Wang</span>
              </div>
            </div>

            {/* Center: Location (if enabled) */}
            {showLocation && (
              <div className="flex-1 mx-4">
                <motion.div 
                  className="flex items-center justify-center text-white/90 text-sm"
                  whileTap={{ scale: 0.95 }}
                >
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>วังสามหมอ, นครปฐม</span>
                </motion.div>
              </div>
            )}

            {/* Right: Notifications + Profile */}
            <div className="flex items-center space-x-2">
              {/* Notifications */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-2 text-white hover:bg-white/20 relative"
                >
                  <Bell className="w-5 h-5" />
                  {notifications > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs min-w-[18px] h-[18px] rounded-full flex items-center justify-center p-0">
                      {notifications}
                    </Badge>
                  )}
                </Button>
              </div>

              {/* Profile/Login */}
              {isAuthenticated ? (
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  {(user as any)?.profileImageUrl ? (
                    <img 
                      src={(user as any).profileImageUrl} 
                      alt="Profile" 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 px-3 py-1 text-sm"
                  onClick={() => window.location.href = '/api/login'}
                >
                  เข้าสู่ระบบ
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Search Bar (Optional) */}
        <div className="px-4 pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="ค้นหาตำแหน่งงาน, บริษัท, หรือสถานที่..."
              className="w-full pl-10 pr-4 py-2 bg-white/90 backdrop-blur-sm border-0 rounded-full text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50"
            onClick={() => setShowMobileMenu(false)}
          >
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="w-80 max-w-[85vw] h-full bg-white shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Menu Header */}
              <div className="bg-gradient-to-r from-primary to-secondary p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {isAuthenticated && (user as any)?.profileImageUrl ? (
                      <img 
                        src={(user as any).profileImageUrl} 
                        alt="Profile" 
                        className="w-12 h-12 rounded-full object-cover border-2 border-white/50"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-white font-semibold">
                        {isAuthenticated ? `${(user as any)?.firstName || 'ผู้ใช้'}` : 'ยินดีต้อนรับ'}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {isAuthenticated ? (user as any)?.email : 'กรุณาเข้าสู่ระบบ'}
                      </p>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowMobileMenu(false)}
                    className="text-white hover:bg-white/20 p-2"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                {menuItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="w-5 h-5 text-gray-600" />
                      <span className="text-gray-800 font-medium">{item.label}</span>
                    </div>
                    {item.badge && (
                      <Badge className="bg-red-500 text-white text-xs min-w-[20px] h-[20px] rounded-full flex items-center justify-center">
                        {item.badge}
                      </Badge>
                    )}
                  </motion.a>
                ))}
                
                {/* Divider */}
                <div className="border-t border-gray-200 my-2" />
                
                {/* Auth Actions */}
                {isAuthenticated ? (
                  <motion.button
                    className="flex items-center space-x-3 px-4 py-3 w-full text-left hover:bg-gray-50 transition-colors"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = '/api/logout'}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: menuItems.length * 0.05 }}
                  >
                    <LogOut className="w-5 h-5 text-red-600" />
                    <span className="text-red-600 font-medium">ออกจากระบบ</span>
                  </motion.button>
                ) : (
                  <motion.button
                    className="flex items-center space-x-3 px-4 py-3 w-full text-left hover:bg-gray-50 transition-colors"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = '/api/login'}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: menuItems.length * 0.05 }}
                  >
                    <User className="w-5 h-5 text-primary" />
                    <span className="text-primary font-medium">เข้าสู่ระบบ</span>
                  </motion.button>
                )}
              </div>

              {/* Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t">
                <p className="text-center text-gray-500 text-sm">
                  ที่นี่วังสามหมอ - Tour Der Wang
                </p>
                <p className="text-center text-gray-400 text-xs mt-1">
                  เชื่อมต่องานดี สร้างอนาคตใหม่
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}