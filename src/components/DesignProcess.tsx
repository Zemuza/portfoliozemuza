import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Users, 
  Lightbulb, 
  Palette, 
  TestTube, 
  Rocket,
  ArrowRight
} from 'lucide-react';

const DesignProcess = () => {
  const processSteps = [
    {
      icon: Search,
      title: 'Research & Discovery',
      description: 'วิจัยผู้ใช้และวิเคราะห์ปัญหา',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'from-pink-50 to-rose-50'
    },
    {
      icon: Users,
      title: 'User Empathy',
      description: 'เข้าใจความต้องการของผู้ใช้',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'from-purple-50 to-violet-50'
    },
    {
      icon: Lightbulb,
      title: 'Ideation',
      description: 'ระดมความคิดและหาแนวทางแก้ไข',
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'from-blue-50 to-indigo-50'
    },
    {
      icon: Palette,
      title: 'Design & Prototype',
      description: 'สร้าง Wireframe และ Prototype',
      color: 'from-cyan-500 to-teal-500',
      bgColor: 'from-cyan-50 to-teal-50'
    },
    {
      icon: TestTube,
      title: 'Test & Validate',
      description: 'ทดสอบกับผู้ใช้จริง',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      icon: Rocket,
      title: 'Launch & Iterate',
      description: 'เปิดตัวและปรับปรุงต่อเนื่อง',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50'
    }
  ];

  const designPrinciples = [
    { title: 'User-Centered Design', description: 'ใส่ใจผู้ใช้เป็นหลัก' },
    { title: 'Visual Hierarchy', description: 'จัดลำดับความสำคัญของข้อมูล' },
    { title: 'Accessibility', description: 'ออกแบบให้ทุกคนเข้าถึงได้' },
    { title: 'Consistency', description: 'ความสม่ำเสมอในการออกแบบ' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
              Design Process & Thinking
            </h2>
            <p className="text-xl text-gray-600">กระบวนการออกแบบที่เน้นผู้ใช้เป็นศูนย์กลาง</p>
          </div>

          {/* Design Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {processSteps.map((step, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 shadow-lg">
                <CardContent className={`p-6 bg-gradient-to-br ${step.bgColor} relative`}>
                  <div className="absolute top-2 right-2 text-xs font-bold text-gray-400">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                  
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
                      <div className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center">
                        <ArrowRight className="w-3 h-3 text-gray-400" />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignProcess;