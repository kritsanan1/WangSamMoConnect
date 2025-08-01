import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import type { TourismAttraction } from "@shared/schema";

export default function LocalTourism() {
  const { data: attractions = [], isLoading } = useQuery<TourismAttraction[]>({
    queryKey: ["/api/tourism-attractions"],
  });

  // Default attractions for initial display
  const defaultAttractions = [
    {
      id: "1",
      name: "พระปฐมเจดีย์",
      description: "องค์พระเจดีย์ที่ใหญ่ที่สุดในโลก สัญลักษณ์ของจังหวัดนครปฐม",
      location: "นครปฐม",
      imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=400&fit=crop",
      relatedJobsCount: 12,
      category: "temple",
    },
    {
      id: "2",
      name: "ตลาดน้ำวังสามหมอ",
      description: "ตลาดน้ำแห่งใหม่ที่รวมอาหารพื้นเมืองและของฝากมากมาย",
      location: "วังสามหมอ",
      imageUrl: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&h=400&fit=crop",
      relatedJobsCount: 8,
      category: "market",
    },
    {
      id: "3",
      name: "วัดไผ่ล้อม",
      description: "วัดเก่าแก่ที่มีสถาปัตยกรรมไทยโบราณที่สวยงาม",
      location: "วังสามหมอ",
      imageUrl: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&h=400&fit=crop",
      relatedJobsCount: 3,
      category: "temple",
    },
  ];

  const displayAttractions = attractions.length > 0 ? attractions : defaultAttractions;

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">ท่องเที่ยววังสามหมอ</h2>
          <p className="text-text-light text-lg">
            สำรวจสถานที่น่าสนใจและโอกาสทางธุรกิจท่องเที่ยวในท้องถิ่น
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse">
                <div className="w-full h-48 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayAttractions.slice(0, 3).map((attraction) => (
              <Card key={attraction.id} className="card-hover overflow-hidden">
                <img
                  src={attraction.imageUrl}
                  alt={attraction.name}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{attraction.name}</h3>
                  <p className="text-text-light mb-4">{attraction.description}</p>
                  <div className="flex items-center text-sm text-accent">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>
                      งาน{attraction.category === 'temple' ? 'ประชาสัมพันธ์' : attraction.category === 'market' ? 'ร้านค้า' : 'ไกด์ท่องเที่ยว'} 
                      มีให้เลือก {attraction.relatedJobsCount} ตำแหน่ง
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Tourism CTA */}
        <div className="text-center mt-12">
          <Button className="bg-gradient-to-r from-secondary to-accent text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg">
            🌏 ดูงานท่องเที่ยวทั้งหมด
          </Button>
        </div>
      </div>
    </section>
  );
}
