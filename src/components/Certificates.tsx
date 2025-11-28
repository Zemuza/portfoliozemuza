import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Award, Calendar, Building, ExternalLink, Eye } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      title: 'การวาดภาพประกวดภาพระบายสี',
      issuer: 'โรงเรียนสารสาสน์พิทยา',
      date: '2023',
      image: '/assets/art-portfolio_variant_3.jpg',
      description: 'ได้รับรางวัลรองชนะเลิศอันดับ 1 หัวข้อ ร่วมฉลอง 50 ปี โรงเรียนสารสาสน์พิทยา',
      skills: ['สีน้ำ', 'วาดภาพ', 'ออกแบบภาพ', 'จัดองค์ประกอบ'],
      credentialId: 'GOOGLE-UX-2023-001'
    },
    {
      title: 'การประกวดทักษะวิชาชีพคหกรรมศาสตร์',
      issuer: 'มหาวิทยาลัยเทคโนโลยีราชมลคลธัญบุรี',
      date: '2022',
      image: '/assets/Photoshop.jpg',
      description: 'ได้รับรางวัลรองชนะเลิศอันดับ 1 หัวข้อ การผลิตสื่อประกอบเล่นนิทาน คำสอนพ่อ',
      skills: ['สีน้ำ', 'วาดภาพ', 'ออกแบบภาพ', 'จัดองค์ประกอบ'],
      credentialId: 'ACE-PS-2022-789'
    },
    {
      title: 'โครงการ สร้างความสุขเพิ่มรอยยิ้ม ผู้สูงอายุ',
      issuer: 'โรงเรียนสารสาสน์วิเทศคลองหลวง',
      date: '2022',
      image: '/assets/GraphicDesign.jpg',
      description: 'โครงการ สร้างความสุขเพิ่มรอยยิ้ม ผู้สูงอายุ',
      skills: [],
      credentialId: 'CALARTS-GD-2022-456'
    },
    {
      title: 'GET start with Azure App',
      issuer: 'SET',
      date: '2021',
      image: '/assets/certificateset.png',
      description: 'หลักสูตรเข้มข้น เริ่มต้นการใช้งาน Azure App',
      skills: ['Azure'],
      credentialId: 'DLAB-UIUX-2021-123'
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
              ใบรับรองและรางวัล
            </h2>
            <p className="text-xl text-gray-600">
              การพัฒนาทักษะและความเชี่ยวชาญอย่างต่อเนื่อง
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {certificates.map((cert, index) => (
              <Card key={index} className="group shadow-lg hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white via-purple-50 to-pink-50 overflow-hidden">
                <CardContent className="p-0">
                  {/* Certificate Image with Click to View */}
                  <div className="relative overflow-hidden">
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="relative cursor-pointer group">
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="absolute bottom-4 left-4 right-4 text-white">
                              <div className="flex items-center gap-2">
                                <Eye className="w-5 h-5" />
                                <span className="font-medium">คลิกเพื่อดูรูปใหญ่</span>
                              </div>
                            </div>
                          </div>
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-white/90 text-purple-600 hover:bg-white">
                              <Award className="w-3 h-3 mr-1" />
                              {cert.date}
                            </Badge>
                          </div>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl w-full p-0 border-0">
                        <div className="relative">
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-auto rounded-lg"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                            <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                            <p className="text-white/90">จาก {cert.issuer} • {cert.date}</p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {/* Certificate Details */}
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                          {cert.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            <span>{cert.issuer}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{cert.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {cert.description}
                    </p>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 hover:from-purple-200 hover:to-pink-200"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Credential ID */}
                    <div className="flex items-center justify-between pt-4 border-t border-purple-100">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                      >
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievement Stats */}
          <div className="mt-16 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  4+
                </div>
                <div className="text-gray-600 font-medium">ใบรับรอง</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  15+
                </div>
                <div className="text-gray-600 font-medium">ทักษะเฉพาะ</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  3
                </div>
                <div className="text-gray-600 font-medium">ปีของการเรียนรู้</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  100%
                </div>
                <div className="text-gray-600 font-medium">ความมุ่งมั่น</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;