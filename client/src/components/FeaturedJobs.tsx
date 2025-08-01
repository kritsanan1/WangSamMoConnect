import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, DollarSign, Clock, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Job } from "@shared/schema";

export default function FeaturedJobs() {
  const { toast } = useToast();
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());

  const { data: jobs = [], isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs/featured"],
  });

  const handleApplyJob = (jobId: string) => {
    toast({
      title: "การสมัครงาน",
      description: "กรุณาเข้าสู่ระบบเพื่อสมัครงาน",
    });
  };

  const handleSaveJob = (jobId: string) => {
    const newSavedJobs = new Set(savedJobs);
    if (savedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
      toast({
        title: "ยกเลิกการบันทึก",
        description: "ลบงานออกจากรายการที่บันทึกแล้ว",
      });
    } else {
      newSavedJobs.add(jobId);
      toast({
        title: "บันทึกงานแล้ว",
        description: "เพิ่มงานลงในรายการที่บันทึกแล้ว",
      });
    }
    setSavedJobs(newSavedJobs);
  };

  const getCompanyInitials = (title: string) => {
    const words = title.split(" ");
    return words.length >= 2 ? words[0][0] + words[1][0] : title.substring(0, 2);
  };

  const getJobTypeLabel = (jobType: string) => {
    const labels: Record<string, string> = {
      full_time: "งานประจำ",
      part_time: "งานพาร์ทไทม์",
      freelance: "งานฟรีแลนซ์",
      contract: "งานสัญญาจ้าง",
    };
    return labels[jobType] || jobType;
  };

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">งานแนะนำสำหรับคุณ</h2>
            <p className="text-text-light text-lg">โอกาสทองที่ไม่ควรพลาด อัพเดทใหม่ทุกวัน</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
                <div className="w-12 h-12 bg-gray-200 rounded-xl mb-4"></div>
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="space-y-2 mb-6">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
                <div className="flex space-x-3">
                  <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
                  <div className="w-10 h-10 bg-gray-200 rounded-xl"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">งานแนะนำสำหรับคุณ</h2>
          <p className="text-text-light text-lg">โอกาสทองที่ไม่ควรพลาด อัพเดทใหม่ทุกวัน</p>
        </div>

        {jobs.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💼</span>
            </div>
            <h3 className="text-xl font-bold mb-2">ยังไม่มีงานแนะนำ</h3>
            <p className="text-text-light">
              กรุณากลับมาดูใหม่ภายหลัง เรากำลังเพิ่มงานใหม่ๆ อยู่เสมอ
            </p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <Card key={job.id} className="card-hover border border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {getCompanyInitials(job.title)}
                        </span>
                      </div>
                      <span className="bg-success/20 text-success px-3 py-1 rounded-full text-sm font-medium">
                        ใหม่
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                    <p className="text-text-light mb-4">องค์กรชั้นนำ</p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm">
                        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{job.location}</span>
                      </div>
                      {(job.salaryMin || job.salaryMax) && (
                        <div className="flex items-center text-sm">
                          <DollarSign className="w-4 h-4 mr-2 text-gray-400" />
                          <span>
                            {job.salaryMin && job.salaryMax
                              ? `${Number(job.salaryMin).toLocaleString()} - ${Number(job.salaryMax).toLocaleString()} บาท`
                              : job.salaryMin
                              ? `เริ่มต้น ${Number(job.salaryMin).toLocaleString()} บาท`
                              : job.salaryMax
                              ? `สูงสุด ${Number(job.salaryMax).toLocaleString()} บาท`
                              : "เงินเดือนตามตกลง"}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center text-sm">
                        <Clock className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{getJobTypeLabel(job.jobType)}</span>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Button
                        className="flex-1 bg-gradient-to-r from-secondary to-accent text-white hover:shadow-lg"
                        onClick={() => handleApplyJob(job.id)}
                      >
                        สมัครงาน
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleSaveJob(job.id)}
                        className={savedJobs.has(job.id) ? "text-red-500 border-red-500" : ""}
                      >
                        <Heart 
                          className={`w-5 h-5 ${savedJobs.has(job.id) ? "fill-current" : ""}`} 
                        />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                variant="outline"
                className="border-2 border-accent text-accent px-8 py-4 rounded-xl font-semibold hover:bg-accent hover:text-white"
              >
                ดูงานทั้งหมด (2,547 ตำแหน่ง)
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
