import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Clock, 
  Users, 
  TrendingUp, 
  Building, 
  Briefcase,
  Heart,
  Search,
  Smartphone,
  Zap,
  Globe,
  Award
} from "lucide-react";
import { motion } from "framer-motion";
import MobileHeader from "@/components/MobileHeader";
import MobileJobSearch from "@/components/MobileJobSearch";
import MobileJobResults from "@/components/MobileJobResults";
import logoPath from "@assets/logo_1754050452815.png";
import heroImagePath from "@assets/wang-yai-park-hero_1754050452816.jpg";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  jobType: string;
  postedDate: string;
  isUrgent?: boolean;
}

export default function Landing() {
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [activeSection, setActiveSection] = useState<"search" | "results">("search");

  const { data: featuredJobs, isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs/featured"],
  });

  const toggleSaveJob = (jobId: string) => {
    const newSavedJobs = new Set(savedJobs);
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
    } else {
      newSavedJobs.add(jobId);
    }
    setSavedJobs(newSavedJobs);
  };

  const stats = [
    { label: "ตำแหน่งงานใหม่", value: "2,547", icon: Briefcase, change: "+12%" },
    { label: "บริษัทที่เข้าร่วม", value: "486", icon: Building, change: "+8%" },
    { label: "ผู้สมัครงานสำเร็จ", value: "15,234", icon: Users, change: "+15%" },
    { label: "อัตราการจ้างงาน", value: "87%", icon: TrendingUp, change: "+3%" },
  ];

  const features = [
    {
      icon: Smartphone,
      title: "มือถือเฟรนด์ลี่",
      description: "ออกแบบมาเพื่อการใช้งานบนมือถือโดยเฉพาะ ใช้งานง่าย สะดวก รวดเร็ว"
    },
    {
      icon: Zap,
      title: "AI แมทชิ่งอัจฉริยะ",
      description: "ระบบ AI ช่วยจับคู่งานที่เหมาะสมกับคุณโดยอัตโนมัติ ประหยัดเวลาในการค้นหา"
    },
    {
      icon: Globe,
      title: "ครอบคลุมทั้งพื้นที่",
      description: "งานจากวังสามหมอและจังหวัดใกล้เคียง รวมถึงอุตสาหกรรมท่องเที่ยว"
    },
    {
      icon: Award,
      title: "คุณภาพได้รับการรับรอง",
      description: "บริษัทและตำแหน่งงานผ่านการคัดสรรและตรวจสอบคุณภาพแล้ว"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/10">
      <MobileHeader />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImagePath} 
            alt="Wang Sam Mo" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10 z-10">
          <motion.div 
            className="absolute top-10 left-10 w-20 h-20 border-2 border-primary rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          ></motion.div>
          <motion.div 
            className="absolute top-32 right-16 w-16 h-16 border-2 border-secondary rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          ></motion.div>
          <motion.div 
            className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-accent rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          ></motion.div>
        </div>

        <div className="relative container mx-auto px-4 py-12 z-20">
          <motion.div 
            className="max-w-4xl mx-auto text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center items-center mb-6">
              <img 
                src={logoPath} 
                alt="Logo" 
                className="w-16 h-16 md:w-20 md:h-20 mr-4 rounded-full shadow-lg"
              />
              <div>
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                  <span className="text-primary">ที่นี่วังสามหมอ</span>
                  <br />
                  <span className="text-secondary text-xl md:text-3xl">Tour Der Wang</span>
                </h1>
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-gray-700 mb-6 font-light">
              แพลตฟอร์มหางานมือถือสำหรับคนยุคใหม่<br/>
              <span className="text-accent font-medium">เชื่อมต่องานดี สร้างอนาคตใหม่ในแผ่นดินแห่งพระปฐมเจดีย์</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-secondary text-white font-semibold px-6 py-3 rounded-full hover:shadow-xl transition-all duration-300"
                  onClick={() => setActiveSection("search")}
                >
                  <Search className="w-5 h-5 mr-2" />
                  เริ่มค้นหางาน
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="font-semibold px-6 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
                >
                  สำหรับนายจ้าง
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Dynamic Search/Results Section */}
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {activeSection === "search" ? (
              <div>
                <MobileJobSearch />
                <div className="text-center mt-6">
                  <Button 
                    variant="ghost" 
                    onClick={() => setActiveSection("results")}
                    className="text-primary hover:text-secondary"
                  >
                    หรือดูผลการค้นหาตัวอย่าง →
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <MobileJobResults />
                <div className="text-center mt-6">
                  <Button 
                    variant="ghost" 
                    onClick={() => setActiveSection("search")}
                    className="text-primary hover:text-secondary"
                  >
                    ← กลับไปค้นหาใหม่
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white/70 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center card-hover">
                  <CardContent className="p-4">
                    <stat.icon className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-3 text-primary" />
                    <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600 mb-2">{stat.label}</div>
                    <Badge variant="secondary" className="text-xs">
                      {stat.change}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-br from-white via-primary/5 to-secondary/10">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              ทำไมต้องเลือกเรา?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              แพลตฟอร์มหางานที่ออกแบบมาเพื่อให้คุณหางานได้ง่ายและรวดเร็วที่สุด
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="card-hover h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-xl">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-secondary to-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            style={{
              backgroundImage: "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)"
            }}
          />
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              พร้อมเริ่มต้นการเดินทางสู่งานใหม่แล้วหรือยัง?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              เข้าร่วมกับเราวันนี้ และค้นพบโอกาสใหม่ๆ ในแผ่นดินมรดกโลก
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  className="bg-white text-primary font-semibold px-8 py-3 rounded-full hover:shadow-xl transition-all duration-300"
                  onClick={() => window.location.href = '/api/login'}
                >
                  สมัครสมาชิกฟรี
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="font-semibold px-8 py-3 rounded-full border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-300"
                >
                  เรียนรู้เพิ่มเติม
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
