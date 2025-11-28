import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Mail, Phone, MapPin, Palette, Figma, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 via-blue-50 to-cyan-50 pt-20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-25 animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-green-400 to-teal-500 rounded-full opacity-20 animate-bounce"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white relative">
                  <img
                    src="/assets/profile-photo.jpg"
                    alt="หรรษธร เกษียร"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent"></div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg animate-pulse">
                  ต้าร์
                </div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="text-center lg:text-left space-y-6">
              <div>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-4">
                  <Badge className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 text-sm">
                    <Palette className="w-4 h-4 mr-2" />
                    UX Designer
                  </Badge>
                  <Badge className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-4 py-2 text-sm">
                    <Figma className="w-4 h-4 mr-2" />
                    Graphic Designer
                  </Badge>
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
                  หรรษธร เกษียร
                </h1>
                <p className="text-xl text-gray-700 mb-6 font-medium">
                  Creative UX/UI Designer & Visual Storyteller
                </p>
                <p className="text-lg text-gray-600 mb-6">
                  สร้างสรรค์ประสบการณ์ผู้ใช้ที่น่าประทับใจและออกแบบกราฟิกที่สื่อความหมาย
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <div className="flex items-center gap-2 text-gray-600 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2">
                    <MapPin className="w-4 h-4" />
                    <span>มหาวิทยาลัยกรุงเทพ</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2">
                    <Mail className="w-4 h-4" />
                    <span>z_zemuza@hotmail.com</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;