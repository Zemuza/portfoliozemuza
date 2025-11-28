import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Github, ExternalLink } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'อีเมล',
      value: 'z_zemuza@hotmail.com',
      href: 'mailto:z_zemuza@hotmail.com',
      color: 'text-blue-500'
    },
    {
      icon: Phone,
      label: 'โทรศัพท์',
      value: '0909624352',
      href: 'tel:0909624352',
      color: 'text-green-500'
    },
    {
      icon: MapPin,
      label: 'ที่อยู่',
      value: 'ต.คลองสาม อ.คลองหลวง ปทุมธานี ไทย',
      href: '#',
      color: 'text-red-500'
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Zemuza',
      icon: Github,
      color: 'hover:bg-gray-900'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">ติดต่อ</h2>
            <p className="text-xl text-gray-600">พร้อมรับฟังและตอบทุกข้อสงสัย มาคุยกันได้เลย!</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">ข้อมูลติดต่อ</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300 group border-0 bg-gradient-to-r from-white to-blue-50">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 bg-[#00000000] mt-[0px] mr-[0px] mb-[0px] ml-[0px] pt-[0px] pr-[0px] pb-[0px] pl-[0px] font-normal opacity-100 text-[#020817]">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300`}>
                          <info.icon className={`w-6 h-6 ${info.color}`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="bg-[#00000000] mt-[0px] mr-[0px] mb-[4px] ml-[0px] pt-[0px] pr-[0px] pb-[0px] pl-[0px] font-semibold opacity-100 text-[#111827]">{info.label}</h4>
                          <p className="break-words bg-[#00000000] mt-[0px] mr-[0px] mb-[0px] ml-[0px] pt-[0px] pr-[0px] pb-[0px] pl-[0px] font-normal opacity-100 text-[#4B5563]">{info.value}</p>
                          {info.href !== '#' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="mt-2 p-0 h-auto text-blue-600 hover:text-blue-700"
                              onClick={() => window.open(info.href, '_blank')}
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              ติดต่อ
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Media */}
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Social Media</h4>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="icon"
                      className={`w-12 h-12 rounded-full transition-all duration-300 ${social.color} hover:text-white border-2 border-gray-300 hover:border-gray-900`}
                      onClick={() => window.open(social.url, '_blank')}
                    >
                      <social.icon className="w-5 h-5" />
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white via-purple-50 to-pink-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">ส่งข้อความถึงฉัน</h3>
                <div className="space-y-6">
                  <div className="text-center p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-xl border border-purple-100">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">พร้อมให้คำปรึกษา</h4>
                    <p className="text-gray-600 mb-6">
                      หากมีโครงการที่น่าสนใจหรือต้องการคำปรึกษาด้านการออกแบบ ติดต่อมาได้เลย
                    </p>
                    <Button 
                      size="lg" 
                      className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all duration-300"
                      onClick={() => window.open('mailto:z_zemuza@hotmail.com', '_blank')}
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      ส่งอีเมล
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-purple-200">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              สร้างด้วย ❤️ โดย <span className="font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">หรรษธร เกษียร</span>
            </p>
            <p className="text-sm">© 2024 Portfolio. สงวนลิขสิทธิ์.</p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;


