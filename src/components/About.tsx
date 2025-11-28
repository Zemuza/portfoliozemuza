import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, BookOpen, Target, Star } from 'lucide-react';

const About = () => {
  const strengths = [
    'การเรียนรู้และปรับตัวได้เร็ว',
    'ความคิดสร้างสรรค์และการแก้ปัญหา',
    'การทำงานเป็นทีมและการสื่อสาร',
    'ความรับผิดชอบและตรงต่อเวลา'
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">เกี่ยวกับฉัน</h2>
            <p className="text-xl text-gray-600">ทำความรู้จักกับประวัติและความสนใจของฉัน</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Summary */}
            <Card className="lg:col-span-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">ประวัติย่อ</h3>
                </div>
                <div className="space-y-4 text-gray-600">
                  <p>
                    ชื่อเล่น ต้าร์ ปัจจุบันกำลังศึกษาอยู่ที่มหาวิทยาลัยกรุงเทพ เครื่องมือและทักษะที่ใช้ในการสร้างสรรค์ผลงาน สิ่งที่ใช้ สามารถใช้ Photoshop Illustrator Figma ออกแบบและตัดต่อวีดีโอ ทำป้าย ทำโลโก้ 
                    สามารถใช้ HTML/CSS ได้ JavaScript และ React และสามารถวาดรูปออกแบบ และ ออกแบบการ์ตูน ไอคอน สามารถใช้ Excel และ Word ทำเอกสารได้
                  </p>
                  <p>
                    มีประสบการณ์ทำงานด้านทหาร เป็นเวลา 2 ปี มีความสนใจในการพัฒนาและเรียนรู้เทคโนโลยีใหม่ๆ อย่างต่อเนื่อง
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="space-y-6">
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-8 h-8 text-blue-500" />
                    <h4 className="text-lg font-semibold">การศึกษา</h4>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>เกรดเฉลี่ย: <span className="font-semibold">2.85</span></div>
                    <div>หน่วยกิต: <span className="font-semibold">103</span></div>
                    <div>สาขา: เทคโนโลยีสารสนเทศ</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-8 h-8 text-purple-500" />
                    <h4 className="text-lg font-semibold">ประสบการณ์</h4>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>ทหาร: <span className="font-semibold">2 ปี</span></div>
                    <div>ตำแหน่ง: สิบตรี บก.ร้อย</div>
                    <div>หน่วย: กองพันทหารราบที่ 2</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Strengths */}
          <Card className="mt-8 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">จุดแข็ง / ความถนัด</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {strengths.map((strength, index) => (
                  <Badge key={index} variant="secondary" className="p-3 text-sm justify-start">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    {strength}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;