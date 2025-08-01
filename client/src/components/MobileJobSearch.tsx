import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Clock, Filter, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { validateForm, jobSearchSchema, sanitizeHTML } from "@/lib/security";

export default function MobileJobSearch() {
  const [searchForm, setSearchForm] = useState({
    jobTitle: "",
    location: "",
    jobType: "",
    salary: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [recentSearches] = useState([
    "พนักงานขาย",
    "แคชเชียร์",
    "พนักงานต้อนรับ",
    "เชฟ",
  ]);

  const locations = [
    { label: "ทุกพื้นที่", value: "all" },
    { label: "วังสามหมอ", value: "วังสามหมอ" },
    { label: "กำแพงแสน", value: "กำแพงแสน" },
    { label: "นครปฐม", value: "นครปฐม" },
    { label: "บ้านแพ้ว", value: "บ้านแพ้ว" },
  ];

  const jobTypes = [
    { label: "ทุกประเภท", value: "all" },
    { label: "งานประจำ", value: "full_time" },
    { label: "งานพาร์ทไทม์", value: "part_time" },
    { label: "งานฟรีแลนซ์", value: "freelance" },
  ];

  const salaryRanges = [
    { label: "ไม่ระบุ", value: "all" },
    { label: "ต่ำกว่า 15,000", value: "0-15000" },
    { label: "15,000 - 25,000", value: "15000-25000" },
    { label: "25,000 - 35,000", value: "25000-35000" },
    { label: "35,000 - 50,000", value: "35000-50000" },
    { label: "มากกว่า 50,000", value: "50000+" },
  ];

  const quickCategories = [
    { label: "🛍️ ค้าปลีก", value: "retail", count: 245 },
    { label: "🍽️ ร้านอาหาร", value: "food", count: 189 },
    { label: "🏨 การท่องเที่ยว", value: "tourism", count: 156 },
    { label: "🚚 ขนส่ง", value: "transport", count: 78 },
    { label: "💄 ความงาม", value: "beauty", count: 67 },
    { label: "🏪 สะดวกซื้อ", value: "convenience", count: 123 },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation
    const { isValid, errors } = validateForm(searchForm, jobSearchSchema);
    if (!isValid) {
      console.log('Form validation errors:', errors);
      return;
    }
    
    // TODO: Implement actual job search functionality with validated data
  };

  const FilterButton = ({ 
    label, 
    options, 
    value, 
    onChange 
  }: {
    label: string;
    options: { label: string; value: string }[];
    value: string;
    onChange: (value: string) => void;
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedOption = options.find(opt => opt.value === value) || options[0];

    return (
      <div className="relative">
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between text-left font-normal"
        >
          <span className="truncate">{selectedOption.label}</span>
          <ChevronDown className="w-4 h-4" />
        </Button>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto"
            >
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 hover:bg-gray-50 ${
                    option.value === value ? 'bg-primary text-primary-foreground' : ''
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        
        {isOpen && (
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Main Search Bar */}
      <div className="p-4 bg-gradient-to-r from-primary to-secondary">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="ค้นหาตำแหน่งงาน..."
              className="pl-12 pr-4 py-3 text-lg bg-white/90 backdrop-blur-sm border-0 rounded-xl"
              value={searchForm.jobTitle}
              onChange={(e) =>
                setSearchForm({ ...searchForm, jobTitle: e.target.value })
              }
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            
            {/* Filter Toggle */}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-500 hover:text-gray-700"
            >
              <Filter className="w-5 h-5" />
            </Button>
          </div>

          {/* Quick Location */}
          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">ใกล้ฉัน:</span>
            <span className="font-medium text-accent">วังสามหมอ</span>
          </div>
        </form>
      </div>

      {/* Advanced Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100 overflow-hidden"
          >
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">ตัวกรองขั้นสูง</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">สถานที่</label>
                  <FilterButton
                    label="สถานที่"
                    options={locations}
                    value={searchForm.location}
                    onChange={(value) => setSearchForm({ ...searchForm, location: value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">ประเภทงาน</label>
                  <FilterButton
                    label="ประเภทงาน"
                    options={jobTypes}
                    value={searchForm.jobType}
                    onChange={(value) => setSearchForm({ ...searchForm, jobType: value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">เงินเดือน</label>
                  <FilterButton
                    label="เงินเดือน"
                    options={salaryRanges}
                    value={searchForm.salary}
                    onChange={(value) => setSearchForm({ ...searchForm, salary: value })}
                  />
                </div>
              </div>

              <Button
                type="submit"
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-secondary to-accent text-white py-3 rounded-xl font-semibold"
              >
                🔍 ค้นหางาน (2,547 ตำแหน่ง)
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recent Searches */}
      {!showFilters && (
        <div className="p-4 border-t border-gray-100">
          <h4 className="text-sm font-medium mb-3 text-gray-600">การค้นหาล่าสุด</h4>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((search, index) => (
              <motion.button
                key={index}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchForm({ ...searchForm, jobTitle: search })}
                className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                <Clock className="w-3 h-3 inline mr-1" />
                {search}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Quick Categories */}
      <div className="p-4 bg-gray-50">
        <h4 className="text-sm font-medium mb-3 text-gray-600">หมวดหมู่ยอดนิยม</h4>
        <div className="grid grid-cols-2 gap-3">
          {quickCategories.map((category) => (
            <motion.div
              key={category.value}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer"
              onClick={() => setSearchForm({ ...searchForm, jobTitle: category.label })}
            >
              <Card className="card-hover">
                <CardContent className="p-3 text-center">
                  <div className="text-lg font-medium">{category.label}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {category.count} ตำแหน่ง
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}