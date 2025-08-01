import { Button } from "@/components/ui/button";
import heroImagePath from "@assets/wang-yai-park-hero_1754050452816.jpg";

export default function Hero() {
  const stats = [
    { value: "2,500+", label: "ตำแหน่งงาน" },
    { value: "850+", label: "บริษัท" },
    { value: "15,000+", label: "ผู้ใช้งาน" },
  ];

  return (
    <section className="gradient-bg thai-pattern min-h-screen flex items-center relative overflow-hidden">
      {/* Thai Pattern Decoration */}
      <div className="absolute top-10 right-10 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full text-accent">
          <path
            fill="currentColor"
            d="M50 10c22.091 0 40 17.909 40 40S72.091 90 50 90 10 72.091 10 50 27.909 10 50 10zm0 8c-17.673 0-32 14.327-32 32s14.327 32 32 32 32-14.327 32-32-14.327-32-32-32z"
          />
          <circle cx="50" cy="50" r="15" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-text-dark mb-6 leading-tight">
              หางาน หาคน
              <br />
              <span className="text-accent">ที่นี่วังสามหมอ</span>
            </h1>
            <p className="text-xl text-text-light mb-8 max-w-2xl">
              แพลตฟอร์มหางานที่ใหญ่ที่สุดในจังหวัดนครปฐม เชื่อมต่อผู้หางานกับนายจ้าง
              พร้อมโอกาสทองในธุรกิจบริการ ค้าปลีก และการท่องเที่ยว
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-accent">{stat.value}</div>
                  <div className="text-sm text-text-light">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="bg-white text-text-dark px-8 py-4 rounded-xl font-semibold hover:shadow-lg">
                🔍 ค้นหางานเดี๋ยวนี้
              </Button>
              <Button
                variant="outline"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-text-dark"
              >
                💼 โพสต์งานสำหรับนายจ้าง
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img
              src={heroImagePath}
              alt="Wang Yai Park landscape with crocodile statue at sunset"
              className="rounded-3xl shadow-2xl w-full object-cover h-80"
            />

            {/* Floating Cards */}
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <p className="font-semibold">งานใหม่วันนี้</p>
                  <p className="text-sm text-text-light">127 ตำแหน่ง</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">💼</span>
                </div>
                <div>
                  <p className="font-semibold">สัมภาษณ์สำเร็จ</p>
                  <p className="text-sm text-text-light">89% อัตราสำเร็จ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
