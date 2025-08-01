import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-dark mb-2">
            สวัสดีคุณ {user?.firstName || 'ผู้ใช้งาน'}!
          </h1>
          <p className="text-text-light">
            ยินดีต้อนรับสู่แพลตฟอร์มหางานที่นี่วังสามหมอ
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold mb-2">ค้นหางาน</h3>
              <p className="text-text-light mb-4">
                ค้นหาโอกาสทางอาชีพที่เหมาะกับคุณในวังสามหมอและพื้นที่ใกล้เคียง
              </p>
              <Button className="w-full bg-gradient-to-r from-secondary to-accent text-white">
                เริ่มค้นหา
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-xl">📝</span>
              </div>
              <h3 className="text-xl font-bold mb-2">สร้างโปรไฟล์</h3>
              <p className="text-text-light mb-4">
                สร้างโปรไฟล์ที่น่าสนใจและอัพโหลด CV เพื่อเพิ่มโอกาสในการได้งาน
              </p>
              <Button variant="outline" className="w-full">
                จัดการโปรไฟล์
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-xl">💼</span>
              </div>
              <h3 className="text-xl font-bold mb-2">งานที่สมัครแล้ว</h3>
              <p className="text-text-light mb-4">
                ติดตามสถานะการสมัครงานและรับการติดต่อจากนายจ้าง
              </p>
              <Button variant="outline" className="w-full">
                ดูสถานะ
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">งานแนะนำสำหรับคุณ</h2>
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-bold mb-2">กำลังเตรียมงานที่เหมาะกับคุณ</h3>
            <p className="text-text-light">
              ระบบกำลังวิเคราะห์โปรไฟล์และความสนใจของคุณเพื่อแนะนำงานที่ตรงใจที่สุด
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
