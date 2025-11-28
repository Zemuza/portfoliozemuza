import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Figma, 
  Palette, 
  Smartphone, 
  Monitor,
  Brush,
  Layers,
  MessageCircle,
  Users,
  Lightbulb,
  Clock,
  Target,
  Zap
} from 'lucide-react';

const Skills = () => {
  const designTools = [
    { name: 'Figma', icon: Figma, color: 'text-purple-600', bg: 'bg-purple-100' },
    { name: 'Adobe XD', icon: Monitor, color: 'text-pink-600', bg: 'bg-pink-100' },
    { name: 'Photoshop', icon: Palette, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Illustrator', icon: Brush, color: 'text-orange-600', bg: 'bg-orange-100' },
    { name: 'Sketch', icon: Layers, color: 'text-yellow-600', bg: 'bg-yellow-100' }

  ];

  const technicalSkills = [
    { name: 'HTML/CSS', icon: Monitor, color: 'text-orange-500', bg: 'bg-orange-100' },
    { name: 'JavaScript', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100' },
    { name: 'React', icon: Layers, color: 'text-blue-500', bg: 'bg-blue-100' },
    { name: 'Responsive Design', icon: Smartphone, color: 'text-green-500', bg: 'bg-green-100' }
  ];

  const softSkills = [
    { name: 'Design Thinking', icon: Lightbulb, color: 'text-yellow-500', description: 'กระบวนการคิดเชิงออกแบบ' },
    { name: 'User Research', icon: Users, color: 'text-blue-500', description: 'การวิจัยผู้ใช้' },
    { name: 'Prototyping', icon: Layers, color: 'text-purple-500', description: 'การสร้างต้นแบบ' },
    { name: 'Visual Communication', icon: MessageCircle, color: 'text-green-500', description: 'การสื่อสารด้วยภาพ' },
    { name: 'Creative Problem Solving', icon: Target, color: 'text-red-500', description: 'การแก้ปัญหาเชิงสร้างสรรค์' },
    { name: 'Project Management', icon: Clock, color: 'text-indigo-500', description: 'การจัดการโครงการ' }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
              ทักษะและความเชี่ยวชาญ
            </h2>
            <p className="text-xl text-gray-600">เครื่องมือและทักษะที่ใช้ในการสร้างสรรค์ผลงาน</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Design Tools */}
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-purple-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Figma className="w-5 h-5 text-white" />
                  </div>
                  Design Tools
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {designTools.map((tool, index) => (
                    <div
                      key={index}
                      className="group flex flex-col items-center gap-3 p-4 rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <div className={`w-12 h-12 rounded-xl ${tool.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <tool.icon className={`w-6 h-6 ${tool.color}`} />
                      </div>
                      <span className="font-medium text-gray-800 text-sm text-center">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Technical Skills */}
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <Monitor className="w-5 h-5 text-white" />
                  </div>
                  Technical Skills
                </h3>
                <div className="space-y-4">
                  {technicalSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="group flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <div className={`w-12 h-12 rounded-xl ${skill.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <skill.icon className={`w-6 h-6 ${skill.color}`} />
                      </div>
                      <div className="flex-1">
                        <span className="font-medium text-gray-800">{skill.name}</span>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* UX/Design Skills */}
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-pink-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  UX/Design Skills
                </h3>
                <div className="space-y-4">
                  {softSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="group p-4 rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors`}>
                          <skill.icon className={`w-5 h-5 ${skill.color}`} />
                        </div>
                        <span className="font-medium text-gray-800">{skill.name}</span>
                      </div>
                      <p className="text-sm text-gray-600 ml-13">{skill.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;