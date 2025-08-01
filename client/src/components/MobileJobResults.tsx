import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Clock, 
  Heart, 
  Share2, 
  Filter,
  SortAsc,
  Briefcase,
  DollarSign,
  Building2,
  ChevronRight,
  Star
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  jobType: string;
  postedDate: string;
  isUrgent: boolean;
  isPremium: boolean;
  companyLogo?: string;
  description: string;
  requirements: string[];
  benefits: string[];
  tags: string[];
}

const mockJobs: Job[] = [
  {
    id: "1",
    title: "พนักงานขายเสื้อผ้า",
    company: "ห้างสรรพสินค้าวังสามหมอ",
    location: "วังสามหมอ, นครปฐม",
    salary: "15,000 - 22,000 บาท",
    jobType: "งานประจำ",
    postedDate: "2 ชั่วโมงที่แล้ว",
    isUrgent: true,
    isPremium: true,
    description: "รับสมัครพนักงานขายเสื้อผ้าสำหรับร้านค้าในเขตวังสามหมอ",
    requirements: ["จบม.6 ขึ้นไป", "มีประสบการณ์การขาย", "บุคลิกดี มีมนุษยสัมพันธ์"],
    benefits: ["ค่าคอมมิชชั่น", "โบนัสประจำปี", "ประกันสังคม"],
    tags: ["ขาย", "แฟชั่น", "ลูกค้า"]
  },
  {
    id: "2", 
    title: "เชฟประจำร้านอาหารไทย",
    company: "ร้านอาหารป้าสมใส",
    location: "กำแพงแสน, นครปฐม",
    salary: "18,000 - 25,000 บาท",
    jobType: "งานประจำ",
    postedDate: "5 ชั่วโมงที่แล้ว",
    isUrgent: false,
    isPremium: false,
    description: "ต้องการเชฟที่มีความชำนาญในการทำอาหารไทยพื้นบ้าน",
    requirements: ["มีประสบการณ์ทำอาหารไทย 2 ปีขึ้นไป", "สามารถทำงานเป็นทีมได้", "ขยัน อดทน"],
    benefits: ["ที่พัก", "อาหาร 3 มื้อ", "วันหยุดประจำสัปดาห์"],
    tags: ["ครัว", "อาหารไทย", "ท้องถิ่น"]
  },
  {
    id: "3",
    title: "ไกด์นำเที่ยวประจำองค์พระปฐมเจดีย์",
    company: "บริษัททัวร์วังสามหมอ",
    location: "นครปฐม",
    salary: "20,000 - 35,000 บาท",
    jobType: "งานประจำ",
    postedDate: "1 วันที่แล้ว",
    isUrgent: true,
    isPremium: true,
    description: "รับสมัครไกด์นำเที่ยวที่มีความรู้เรื่องประวัติศาสตร์และวัฒนธรรมไทย",
    requirements: ["พูดภาษาอังกฤษได้", "มีใบอนุญาตไกด์", "รักงานบริการ"],
    benefits: ["ค่าเบี้ยเลี้ยง", "ค่าน้ำมัน", "โบนัสตามผลงาน"],
    tags: ["ท่องเที่ยว", "ประวัติศาสตร์", "ภาษา"]
  }
];

export default function MobileJobResults() {
  const [jobs] = useState<Job[]>(mockJobs);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<"recent" | "salary" | "distance">("recent");
  const [showFilters, setShowFilters] = useState(false);

  const toggleSaveJob = (jobId: string) => {
    const newSavedJobs = new Set(savedJobs);
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
    } else {
      newSavedJobs.add(jobId);
    }
    setSavedJobs(newSavedJobs);
  };

  const JobCard = ({ job, index }: { job: Job; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="mb-4"
    >
      <Card className="card-hover overflow-hidden">
        <CardContent className="p-0">
          {/* Premium/Urgent Banner */}
          {(job.isPremium || job.isUrgent) && (
            <div className={`px-4 py-2 text-white text-sm font-medium ${
              job.isPremium ? 'bg-gradient-to-r from-amber-500 to-yellow-500' : 'bg-red-500'
            }`}>
              {job.isPremium && job.isUrgent && (
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4" />
                  <span>งานพรีเมี่ยม • เร่งด่วน</span>
                </div>
              )}
              {job.isPremium && !job.isUrgent && (
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4" />
                  <span>งานพรีเมี่ยม</span>
                </div>
              )}
              {!job.isPremium && job.isUrgent && (
                <span>🚨 เร่งด่วน</span>
              )}
            </div>
          )}

          <div className="p-4">
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-1 leading-tight">
                  {job.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <Building2 className="w-4 h-4 mr-1" />
                  <span className="text-sm">{job.company}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSaveJob(job.id)}
                  className={`p-2 ${savedJobs.has(job.id) ? 'text-red-500' : 'text-gray-400'}`}
                >
                  <Heart className={`w-5 h-5 ${savedJobs.has(job.id) ? 'fill-current' : ''}`} />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 text-gray-400">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Location & Salary */}
            <div className="flex flex-wrap gap-3 mb-3">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{job.location}</span>
              </div>
              <div className="flex items-center text-green-600 font-medium">
                <DollarSign className="w-4 h-4 mr-1" />
                <span className="text-sm">{job.salary}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="secondary" className="text-xs">
                <Briefcase className="w-3 h-3 mr-1" />
                {job.jobType}
              </Badge>
              {job.tags.slice(0, 2).map((tag, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Posted Time */}
            <div className="flex items-center justify-between">
              <div className="flex items-center text-gray-500 text-sm">
                <Clock className="w-4 h-4 mr-1" />
                <span>{job.postedDate}</span>
              </div>
              
              <Button 
                variant="default" 
                size="sm"
                className="bg-gradient-to-r from-secondary to-accent text-white px-4 hover:shadow-lg transition-all duration-200"
              >
                ดูรายละเอียด
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="space-y-4">
      {/* Results Header */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm">
        <div>
          <h2 className="font-bold text-xl text-gray-900">ผลการค้นหา</h2>
          <p className="text-gray-600 text-sm">พบ {jobs.length} ตำแหน่งงาน</p>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-1"
          >
            <Filter className="w-4 h-4" />
            <span>กรอง</span>
          </Button>
          
          <Button variant="outline" size="sm" className="flex items-center space-x-1">
            <SortAsc className="w-4 h-4" />
            <span>เรียง</span>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white rounded-xl p-4 shadow-sm overflow-hidden"
          >
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">ตัวกรองผลการค้นหา</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">เรียงตาม</label>
                  <select 
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  >
                    <option value="recent">ล่าสุด</option>
                    <option value="salary">เงินเดือน</option>
                    <option value="distance">ระยะทาง</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">ประเภทงาน</label>
                  <select className="w-full p-2 border border-gray-300 rounded-lg">
                    <option>ทุกประเภท</option>
                    <option>งานประจำ</option>
                    <option>งานพาร์ทไทม์</option>
                  </select>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="cursor-pointer">งานเร่งด่วน</Badge>
                <Badge variant="secondary" className="cursor-pointer">งานพรีเมี่ยม</Badge>
                <Badge variant="secondary" className="cursor-pointer">เงินเดือนสูง</Badge>
                <Badge variant="secondary" className="cursor-pointer">ใกล้ฉัน</Badge>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Job Results */}
      <div className="space-y-0">
        {jobs.map((job, index) => (
          <JobCard key={job.id} job={job} index={index} />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center py-6">
        <Button 
          variant="outline" 
          className="px-8 py-3 bg-white hover:bg-gray-50 border-2 border-primary text-primary font-semibold"
        >
          โหลดงานเพิ่มเติม
        </Button>
      </div>
    </div>
  );
}