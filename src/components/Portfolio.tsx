import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Eye, Palette, Smartphone, Brush, Monitor, Figma } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-Commerce Mobile App Design',
      description: 'ออกแบบ UX/UI สำหรับแอปพลิเคชันซื้อขายออนไลน์ เน้นความง่ายในการใช้งานและประสบการณ์ผู้ใช้ที่ลื่นไหล',
      image: '/assets/ui-ux-mockups.png',
      category: 'UX/UI Design',
      icon: Smartphone,
      tags: ['Figma', 'User Research', 'Prototyping', 'Mobile Design'],
      demoUrl: 'https://www.figma.com/design/j2d9X8BhvEgmhZ7GlDNEXg/Design-System?node-id=106-4&t=Id2TsGSnsB5d8Rki-1',
      codeUrl: 'https://www.figma.com/design/j2d9X8BhvEgmhZ7GlDNEXg/Design-System?node-id=106-4&t=Id2TsGSnsB5d8Rki-1',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'pixiv',
      description: 'เว็ปลงผลงานการวาดภาพ',
      image: '/assets/graphic-portfolio.jpg',
      category: 'Drawing Design',
      icon: Palette,
      tags: ['Illustrator', 'Photoshop', 'CLIP STUDIO', 'Canva'],
      demoUrl: 'https://www.pixiv.net/en/users/15697165',
      codeUrl: 'https://www.pixiv.net/en/users/15697165',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'github.com zemuza101',
      description: 'เว็ป Github',
      image: '/assets/design-workspace.jpg',
      category: 'Github Code',
      icon: Monitor,
      tags: ['Code', 'HTML/CSS', 'JavaScript', 'React'],
      demoUrl: 'https://github.com/zemuza101/TickTack2',
      codeUrl: 'https://github.com/zemuza101/TickTack2',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'Award-Winning Art Competition',
      description: 'ได้รับรางวัลรองชนะเลิศอันดับ 1 การประกวดภาพระบายสี หัวข้อ ร่วมฉลอง 50 ปี โรงเรียนสารสาสน์พิทยา',
      image: '/assets/art-portfolio_variant_3.jpg',
      category: 'Competition',
      icon: Brush,
      tags: ['Award Winner', 'Traditional Art', 'Competition', 'Recognition'],
      demoUrl: '#',
      codeUrl: '#',
      gradient: 'from-pink-500 to-rose-500'
    }
  ];

  const categories = ['All', 'UX/UI Design', 'Graphic Design', 'Digital Art', 'Design System'];

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
              Creative Portfolio
            </h2>
            <p className="text-xl text-gray-600">รวมผลงานออกแบบที่สร้างสรรค์และน่าประทับใจ</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="px-6 py-2 cursor-pointer hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white hover:border-transparent transition-all duration-300"
              >
                {category}
              </Badge>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 bg-white">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <Badge className={`bg-gradient-to-r ${project.gradient} text-white shadow-lg`}>
                      <project.icon className="w-3 h-3 mr-1" />
                      {project.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="secondary"
                        className="bg-white/90 hover:bg-white"
                        onClick={() => window.open(project.demoUrl, '_blank')}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="secondary"
                        className="bg-white/90 hover:bg-white"
                        onClick={() => window.open(project.codeUrl, '_blank')}
                      >
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs bg-gray-100 hover:bg-gray-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className={`flex-1 bg-gradient-to-r ${project.gradient} hover:shadow-lg transition-all duration-300`}
                      onClick={() => window.open(project.demoUrl, '_blank')}
                    >
                      <Eye className="w-3 h-3 mr-2" />
                      View
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 hover:bg-gray-50"
                      onClick={() => window.open(project.codeUrl, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 mr-2" />
                      Link
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          
        </div>
      </div>
    </section>
  );
};

export default Portfolio;