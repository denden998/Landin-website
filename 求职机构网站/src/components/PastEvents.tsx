import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { Language } from '../App';
import event1 from 'figma:asset/b46318a10ce89d7130bf180a6e01cf3047360065.png';
import event2 from 'figma:asset/e3a51220c39f7c118dc2eba33052273cccfecb63.png';
import event4 from 'figma:asset/177ec357fd1a2393a91e84d989c4d870d3e85160.png';
import event6 from 'figma:asset/23684c2fc43aa01148cfb33bf3aec07ec74495f6.png';
import event7 from 'figma:asset/1134b4f347f87b06c39445f5830394291be7466c.png';
import event8 from 'figma:asset/05bf7af36c694da2622463cffbd87823e346be8b.png';
import event9 from 'figma:asset/3e88b812bc4bf4bd86733d7bbd22115c89e8ec01.png';
import event10 from 'figma:asset/1b421b462ca1a10b5707e287c0ac48cc75c35c9f.png';
import event11 from 'figma:asset/91c68f316b27cc42f0630907f2f926fc16027576.png';

const translations = {
  zh: {
    title: '我们的活动足迹',
    subtitle: '连接中美，助力留学生职业发展',
    events: [
      {
        title: '腾讯总部深度战略合作',
        description: '与腾讯建立长期合作关系，为学生提供互联网巨头的内推与职业发展机会',
        image: event7
      },
      {
        title: '微信/WeChat总部合作交流',
        description: '深入全球最大社交平台总部，为学生开辟社交媒体领域职业通道',
        image: event8
      },
      {
        title: '小红书总部战略合作',
        description: '携手新兴社交电商平台，为学生提供内容创作与运营岗位内推资源',
        image: event9
      },
      {
        title: 'SHEIN总部深度合作',
        description: '对接跨境电商独角兽，为学生打通全球电商与供应链职业路径',
        image: event10
      },
      {
        title: '京东物流总部战略合作',
        description: '携手中国最大电商物流企业，为学生提供供应链管理与物流科技岗位机会',
        image: event11
      },
      {
        title: '合作院校招聘会现场',
        description: '与顶尖院校深度合作，为学生提供一站式求职服务',
        image: event4
      },
      {
        title: '企业现场招聘',
        description: '组织企业专场招聘会，搭建学生与名企的直通桥梁',
        image: event6
      },
      {
        title: '2025中美可持续发展研讨会',
        description: '与行业领袖共同探讨国际学生职业规划',
        image: event1
      },
      {
        title: '政府合作交流活动',
        description: '建立官方合作关系，为学生提供更多机会',
        image: event2
      }
    ]
  },
  en: {
    title: 'Our Events & Activities',
    subtitle: 'Connecting China and USA, empowering international students',
    events: [
      {
        title: 'Strategic Partnership with Tencent Headquarters',
        description: 'Establishing long-term collaboration with Tencent to provide students with referral opportunities at tech giants',
        image: event7
      },
      {
        title: 'WeChat Headquarters Collaboration',
        description: 'Deep engagement with the world\'s largest social platform, opening career pathways in social media',
        image: event8
      },
      {
        title: 'Xiaohongshu (RED) Headquarters Partnership',
        description: 'Partnering with emerging social commerce platform for content creation and operations roles',
        image: event9
      },
      {
        title: 'SHEIN Headquarters Collaboration',
        description: 'Connecting with cross-border e-commerce unicorn, unlocking global e-commerce and supply chain careers',
        image: event10
      },
      {
        title: 'JD Logistics Headquarters Partnership',
        description: 'Collaborating with China\'s largest e-commerce logistics company, providing supply chain and logistics tech opportunities',
        image: event11
      },
      {
        title: 'Campus Career Fair',
        description: 'Deep collaboration with top universities providing comprehensive career services',
        image: event4
      },
      {
        title: 'Corporate Recruitment Event',
        description: 'Organizing exclusive corporate hiring events connecting students with leading companies',
        image: event6
      },
      {
        title: '2025 Sino-American Symposium on Sustainable Development',
        description: 'Career planning discussions with industry leaders',
        image: event1
      },
      {
        title: 'Government Partnership Exchange',
        description: 'Building official partnerships for more opportunities',
        image: event2
      }
    ]
  },
};

interface PastEventsProps {
  language: Language;
}

export function PastEvents({ language }: PastEventsProps) {
  const t = translations[language];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % t.events.length);
    }, 5000); // 每5秒切换一次

    return () => clearInterval(timer);
  }, [t.events.length]);

  const currentEvent = t.events[currentIndex];

  return (
    <section className="py-24 md:py-32 bg-amber-50">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4" style={{ fontWeight: 600 }}>
            {t.title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-600" style={{ fontWeight: 300 }}>
            {t.subtitle}
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white">
            {/* Image Carousel */}
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                >
                  <img
                    src={currentEvent.image}
                    alt={currentEvent.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Text Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                    <motion.h3
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="text-2xl md:text-3xl lg:text-4xl text-white mb-3"
                      style={{ fontWeight: 600 }}
                    >
                      {currentEvent.title}
                    </motion.h3>
                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className="text-lg md:text-xl text-white/90"
                      style={{ fontWeight: 300 }}
                    >
                      {currentEvent.description}
                    </motion.p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
              {t.events.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? 'w-12 h-2 bg-white'
                      : 'w-2 h-2 bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mt-6">
            {t.events.map((event, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
                  index === currentIndex
                    ? 'ring-2 ring-orange-500 shadow-lg scale-110'
                    : 'opacity-50 hover:opacity-100 hover:scale-105'
                }`}
              >
                <div className="aspect-video">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {index === currentIndex && (
                  <div className="absolute inset-0 bg-orange-500/20"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}