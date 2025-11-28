import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Briefcase, Award, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const education = [
    {
      degree: 'ปริญญาตรี - เทคโนโลยีสารสนเทศ',
      school: 'มหาวิทยาลัยกรุงเทพ',
      period: '2564 - ปัจจุบัน',
      gpa: '2.85',
      credits: '103 หน่วยกิต',
      details: 'คณะเทคโนโลยีสารสนเทศและนวัตกรรม'
    },
    {
      degree: 'มัธยมศึกษา ภาควิชา วิทย-คณิต',
      school: 'โรงเรียนสารสาสน์วิเทศคลองหลวง',
      period: '2557-2559',
      gpa: '2.67',
      details: 'แผนการเรียนวิทยาศาสตร์-คณิตศาสตร์'
    }
  ];

  const workExperience = [
    {
      position: 'สิบตรี บก.ร้อย',
      company: 'กองพันทหารราบที่ 2 กรมทหารราบที่ 8',
      location: 'ค่ายมหาศักดิพลเสพ',
      period: '2561-2564',
      responsibilities: [
        'จัดการเอกสารและข้อมูลทางคอมพิวเตอร์',
        'รับผิดชอบข้อมูลของพลทหาร',
        'ประสานงานและบริหารจัดการทีม'
      ]
    }
  ];

  const competitions = [
    {
      title: 'การวาดภาพประกวดภาพระบายสี',
      organizer: 'โรงเรียนสารสาสน์พิทยา',
      date: '22/12/2557',
      award: 'รางวัลรองชนะเลิศอันดับ 1',
      topic: 'ร่วมฉลอง 50 ปี โรงเรียนสารสาสน์พิทยา'
    },
    {
      title: 'การประกวดทักษะวิชาชีพคหกรรมศาสตร์',
      organizer: 'มหาวิทยาลัยเทคโนโลยีราชมลคลธัญบุรี',
      date: '1/12/2559',
      award: 'รางวัลรองชนะเลิศอันดับ 1',
      topic: 'การผลิตสื่อประกอบเล่นนิทาน คำสอนพ่อ'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">ประสบการณ์ / การศึกษา</h2>
            <p className="text-xl text-gray-600">เส้นทางการเรียนรู้และประสบการณ์ทำงาน</p>
          </div>

          {/* Education */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              การศึกษา
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900">{edu.degree}</h4>
                        <p className="text-blue-600 font-medium">{edu.school}</p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 mt-2 md:mt-0">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 mb-3">
                      <Badge variant="secondary">เกรดเฉลี่ย: {edu.gpa}</Badge>
                      {edu.credits && <Badge variant="outline">{edu.credits}</Badge>}
                    </div>
                    <p className="text-gray-600">{edu.details}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              ประสบการณ์ทำงาน
            </h3>
            <div className="space-y-6">
              {workExperience.map((work, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900">{work.position}</h4>
                        <p className="text-blue-600 font-medium">{work.company}</p>
                        <div className="flex items-center gap-2 text-gray-500 mt-1">
                          <MapPin className="w-4 h-4" />
                          <span>{work.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 mt-2 md:mt-0">
                        <Calendar className="w-4 h-4" />
                        <span>{work.period}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-medium text-gray-800">หน้าที่ความรับผิดชอบ:</h5>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {work.responsibilities.map((resp, idx) => (
                          <li key={idx}>{resp}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Competitions */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              การประกวด
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {competitions.map((comp, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>{comp.date}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{comp.title}</h4>
                    <p className="text-blue-600 font-medium mb-3">{comp.organizer}</p>
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white mb-3">
                      {comp.award}
                    </Badge>
                    <p className="text-gray-600 text-sm">{comp.topic}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;