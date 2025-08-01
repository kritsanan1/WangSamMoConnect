export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "สมัครสมาชิก",
      description: "สร้างโปรไฟล์ อัพโหลด CV และแสดงผลงานของคุณให้นายจ้างเห็น",
    },
    {
      number: 2,
      title: "ค้นหาและสมัครงาน",
      description: "ใช้ตัวกรองขั้นสูงเพื่อหางานที่ตรงใจ และสมัครด้วยคลิกเดียว",
    },
    {
      number: 3,
      title: "เริ่มต้นอาชีพใหม่",
      description: "รับการติดต่อจากนายจ้าง นัดสัมภาษณ์ และเริ่มงานใหม่",
    },
  ];

  const successStories = [
    {
      name: "คุณสมศรี ใจดี",
      position: "พนักงานขาย - โลตัส",
      quote: "หลังจากตกงาน ผมหางานใหม่ผ่านที่นี่วังสามหมอเจอภายใน 2 สัปดาห์ ขณะนี้ทำงานที่โลตัสและมีความสุขมาก",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c5ad?w=150&h=150&fit=crop&crop=face",
    },
    {
      name: "คุณสมชาย รักงาน",
      position: "เชฟ - โรงแรม 5 ดาว",
      quote: "จบใหม่หางานยาก แต่ที่นี่ช่วยให้ผมได้งานในฝันที่โรงแรม 5 ดาวในนครปฐม เงินเดือนดีกว่าที่คิดไว้",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/30 to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">ทำอย่างไรให้หางานสำเร็จ</h2>
          <p className="text-text-light text-lg">เพียง 3 ขั้นตอนง่ายๆ เริ่มต้นอาชีพใหม่ได้ทันที</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-secondary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">{step.number}</span>
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-text-light">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Success Stories */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">เรื่องราวความสำเร็จ</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <img
                    src={story.avatar}
                    alt={`Portrait of ${story.name}`}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold">{story.name}</h4>
                    <p className="text-sm text-text-light">{story.position}</p>
                  </div>
                </div>
                <p className="text-text-light italic">"{story.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
