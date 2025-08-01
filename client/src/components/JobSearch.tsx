import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

export default function JobSearch() {
  const [searchForm, setSearchForm] = useState({
    jobTitle: "",
    location: "",
    jobType: "",
    salary: "",
  });

  const categories = [
    { label: "🛍️ ค้าปลีก", value: "retail" },
    { label: "🍽️ ร้านอาหาร", value: "food" },
    { label: "🏨 การท่องเที่ยว", value: "tourism" },
    { label: "🚚 ขนส่ง", value: "transport" },
    { label: "💄 ความงาม", value: "beauty" },
    { label: "🏪 สะดวกซื้อ", value: "convenience" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Job search submitted:", searchForm);
    // TODO: Implement job search with filters
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8">ค้นหางานที่ใช่สำหรับคุณ</h2>

          {/* Search Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Job Title Search */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-dark">ตำแหน่งงาน</label>
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="พนักงานขาย, แคชเชียร์..."
                    className="pl-10"
                    value={searchForm.jobTitle}
                    onChange={(e) =>
                      setSearchForm({ ...searchForm, jobTitle: e.target.value })
                    }
                  />
                  <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>

              {/* Location Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-dark">สถานที่</label>
                <Select
                  value={searchForm.location}
                  onValueChange={(value) =>
                    setSearchForm({ ...searchForm, location: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="ทุกพื้นที่" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">ทุกพื้นที่</SelectItem>
                    <SelectItem value="วังสามหมอ">วังสามหมอ</SelectItem>
                    <SelectItem value="กำแพงแสน">กำแพงแสน</SelectItem>
                    <SelectItem value="นครปฐม">นครปฐม</SelectItem>
                    <SelectItem value="บ้านแพ้ว">บ้านแพ้ว</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Job Type Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-dark">ประเภทงาน</label>
                <Select
                  value={searchForm.jobType}
                  onValueChange={(value) =>
                    setSearchForm({ ...searchForm, jobType: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="ทุกประเภท" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">ทุกประเภท</SelectItem>
                    <SelectItem value="full_time">งานประจำ</SelectItem>
                    <SelectItem value="part_time">งานพาร์ทไทม์</SelectItem>
                    <SelectItem value="freelance">งานฟรีแลนซ์</SelectItem>
                    <SelectItem value="contract">งานสัญญาจ้าง</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Salary Range */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-dark">เงินเดือน</label>
                <Select
                  value={searchForm.salary}
                  onValueChange={(value) =>
                    setSearchForm({ ...searchForm, salary: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="ไม่ระบุ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">ไม่ระบุ</SelectItem>
                    <SelectItem value="0-15000">ต่ำกว่า 15,000</SelectItem>
                    <SelectItem value="15000-25000">15,000 - 25,000</SelectItem>
                    <SelectItem value="25000-35000">25,000 - 35,000</SelectItem>
                    <SelectItem value="35000-50000">35,000 - 50,000</SelectItem>
                    <SelectItem value="50000+">มากกว่า 50,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Search Button */}
            <div className="text-center">
              <Button
                type="submit"
                className="bg-gradient-to-r from-secondary to-accent text-white px-12 py-4 rounded-xl font-semibold hover:shadow-lg"
              >
                🔍 ค้นหางาน (2,547 ตำแหน่ง)
              </Button>
            </div>
          </form>

          {/* Quick Categories */}
          <div className="mt-8 pt-8 border-t border-gray-100">
            <h3 className="text-lg font-semibold mb-4 text-center">หมวดหมู่ยอดนิยม</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.value}
                  className="px-4 py-2 bg-primary text-text-dark rounded-full text-sm hover:bg-secondary transition-colors"
                  onClick={() => setSearchForm({ ...searchForm, jobTitle: category.label })}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
