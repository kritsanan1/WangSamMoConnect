import { Button } from "@/components/ui/button";

export default function CTASection() {
  const trustIndicators = [
    {
      title: "ปลอดภัย",
      subtitle: "ข้อมูลเข้ารหัส SSL",
    },
    {
      title: "ฟรี 100%",
      subtitle: "ใช้งานโดยไม่เสียค่าใช้จ่าย",
    },
    {
      title: "รวดเร็ว",
      subtitle: "หางานได้ภายใน 24 ชม.",
    },
  ];

  return (
    <section className="py-16 gradient-bg">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-6">
          พร้อมเริ่มต้นอาชีพใหม่แล้วหรือยัง?
        </h2>
        <p className="text-xl text-text-light mb-8">
          เข้าร่วมกับเราวันนี้ และค้นพบโอกาสทางอาชีพที่ไม่มีที่สิ้นสุด
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button className="bg-white text-text-dark px-8 py-4 rounded-xl font-semibold hover:shadow-lg">
            🔍 หางานเดี๋ยวนี้
          </Button>
          <Button
            variant="outline"
            className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-text-dark"
          >
            💼 โพสต์งานฟรี
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-3 gap-6 text-center">
          {trustIndicators.map((indicator, index) => (
            <div key={index}>
              <div className="text-2xl font-bold text-text-dark">{indicator.title}</div>
              <div className="text-sm text-text-light">{indicator.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
