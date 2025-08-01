import { Button } from "@/components/ui/button";
import logoPath from "@assets/logo_1754050452815.png";

export default function Footer() {
  const navigation = {
    main: [
      { name: "หน้าแรก", href: "#" },
      { name: "หางาน", href: "#" },
      { name: "โพสต์งาน", href: "#" },
      { name: "บริษัท", href: "#" },
      { name: "ท่องเที่ยว", href: "#" },
    ],
    contact: [
      { icon: "📍", text: "วังสามหมอ, นครปฐม" },
      { icon: "📞", text: "034-XXX-XXX" },
      { icon: "📧", text: "info@wangsammo.com" },
    ],
    social: [
      { name: "FB", href: "#" },
      { name: "IG", href: "#" },
      { name: "LINE", href: "#" },
    ],
    legal: [
      { name: "นโยบายความเป็นส่วนตัว", href: "#" },
      { name: "เงื่อนไขการใช้งาน", href: "#" },
      { name: "ช่วยเหลือ", href: "#" },
    ],
  };

  return (
    <footer className="bg-text-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center">
                <img src={logoPath} alt="Logo" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold">ที่นี่วังสามหมอ</h3>
                <p className="text-sm text-gray-400">Tour Der Wang</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              แพลตฟอร์มหางานอันดับ 1 ในจังหวัดนครปฐม เชื่อมต่อผู้หางานกับนายจ้าง
              สร้างอาชีพที่ยั่งยืนในชุมชนท้องถิ่น
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {navigation.social.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="sm"
                  className="w-10 h-10 bg-gray-700 rounded-lg hover:bg-accent"
                  asChild
                >
                  <a href={social.href}>
                    <span className="text-sm">{social.name}</span>
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">เมนูหลัก</h4>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-300 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">ติดต่อเรา</h4>
            <ul className="space-y-3">
              {navigation.contact.map((contact, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <span className="mr-2">{contact.icon}</span>
                  <span>{contact.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 ที่นี่วังสามหมอ - Tour Der Wang. สงวนลิขสิทธิ์.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {navigation.legal.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-400 hover:text-accent text-sm transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
