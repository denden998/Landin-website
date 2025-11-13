import type { Language } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { IdCard, FileCheck, Calendar, Users, Shield, Briefcase } from 'lucide-react';

const translations = {
  zh: {
    heroTitle: '身份规划服务',
    heroSubtitle: '让留美之路，不再是一场"拼运气"的冒险',
    
    // 主标题
    mainTitle: '身份规划（Identity Pathway）',
    mainSubtitle: '从学生身份到职业未来的完整护航',
    
    // 开场段落
    intro1: '留在美国，其实从来不是一场"拼运气"的冒险，而是一场需要被认真设计的人生计划。',
    intro2: '上岸 LandIn 与持牌律师团队合作，为留学生打造从 CPT → OPT → H-1B → 绿卡的完整身份路线，让每一步都更安心、更明确。',
    intro3: '我们会根据你的专业、求职方向和留美计划，为你制定个人专属的身份时间线；律师团队会负责所有需要递交的法律文件，让你不用自己盯表格、不用自己查法规，也不用担心错过任何关键时间。',
    
    // 服务内容
    servicesTitle: '你能从我们这里得到——',
    services: [
      {
        title: 'CPT / OPT 申请指导',
        description: 'CPT / OPT 怎么选？什么时候申请最稳？我们会告诉你确切节奏。',
      },
      {
        title: '身份到期应急方案',
        description: '找工作时身份快到期？给你补救方案 + 时间线调整。',
      },
      {
        title: 'H-1B 抽签全程支持',
        description: '想抽 H-1B？我们做策略评估 + 雇主沟通 + 律师递件。',
      },
      {
        title: '绿卡申请协助',
        description: '想留长期？律师团队协助你做EB 系列或家庭类绿卡申请。',
      },
      {
        title: '全流程对接',
        description: '所有流程，我们都帮你对接好。所有文件，律师团队帮你处理。',
      },
      {
        title: '个性化时间线',
        description: '你只需要准备资料 + 按步骤走，就能从学生身份稳稳走到职业未来。',
      },
    ],
    
    // 结尾
    closingTitle: '留美从来不是"自己扛"',
    closing1: '而是有人陪你一起——',
    closing2: '把路铺直、把坑避开、把未来变得可见。',
    closing3: '加入上岸 LandIn，让你的每一步，都不再孤单。',
  },
  en: {
    heroTitle: 'Identity Pathway Services',
    heroSubtitle: 'Your path to staying in the US—designed, not left to chance',
    
    // Main title
    mainTitle: 'Identity Pathway',
    mainSubtitle: 'Complete support from student status to professional future',
    
    // Opening paragraphs
    intro1: 'Staying in the United States isn\'t a game of luck—it\'s a carefully designed life plan.',
    intro2: 'LandIn partners with licensed immigration attorneys to create a complete pathway from CPT → OPT → H-1B → Green Card for international students, making every step more secure and clear.',
    intro3: 'We customize a personalized identity timeline based on your major, career direction, and long-term US plans. Our legal team handles all required documentation, so you don\'t need to track forms, research regulations, or worry about missing critical deadlines.',
    
    // Services
    servicesTitle: 'What you\'ll get from us:',
    services: [
      {
        title: 'CPT / OPT Application Guidance',
        description: 'CPT or OPT? When to apply for maximum stability? We\'ll tell you the exact rhythm.',
      },
      {
        title: 'Visa Expiration Contingency Plans',
        description: 'Visa expiring while job hunting? We provide contingency plans + timeline adjustments.',
      },
      {
        title: 'H-1B Lottery Full Support',
        description: 'Want to enter the H-1B lottery? We do strategy assessment + employer communication + attorney filing.',
      },
      {
        title: 'Green Card Application Assistance',
        description: 'Planning long-term stay? Our legal team assists with EB series or family-based green card applications.',
      },
      {
        title: 'Full Process Coordination',
        description: 'All processes—we coordinate for you. All documents—our legal team handles them.',
      },
      {
        title: 'Personalized Timeline',
        description: 'You simply prepare materials and follow the steps, transitioning smoothly from student status to professional future.',
      },
    ],
    
    // Closing
    closingTitle: 'Staying in America was never meant to be "figured out alone"',
    closing1: 'It\'s about having someone walk with you—',
    closing2: 'Paving the path, avoiding pitfalls, and making your future visible.',
    closing3: 'Join LandIn—let every step you take be supported.',
  },
};

interface OtherServicesPageProps {
  language: Language;
  onNavigate?: (page: any) => void;
}

export function OtherServicesPage({ language }: OtherServicesPageProps) {
  const t = translations[language];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-orange-400 via-pink-400 to-purple-400 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl mb-6">{t.heroTitle}</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-95">
              {t.heroSubtitle}
            </p>
          </div>
        </div>
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">{t.mainTitle}</h2>
            <p className="text-xl text-orange-600">{t.mainSubtitle}</p>
          </div>

          {/* Intro Paragraphs */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-gradient-to-br from-orange-50 to-pink-50 p-8 rounded-2xl border border-orange-100 shadow-md">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {t.intro1}
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {t.intro2}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {t.intro3}
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="max-w-6xl mx-auto mb-16">
            <h3 className="text-3xl mb-8 text-center text-gray-900">{t.servicesTitle}</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.services.map((service, index) => {
                const icons = [Calendar, FileCheck, Shield, Briefcase, Users, IdCard];
                const Icon = icons[index];
                return (
                  <Card key={index} className="border-2 hover:border-orange-400 hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-orange-600" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Closing Message */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-orange-500 to-pink-500 p-10 rounded-2xl shadow-xl text-center text-white">
              <h3 className="text-3xl mb-4">{t.closingTitle}</h3>
              <p className="text-xl mb-3 leading-relaxed opacity-95">
                {t.closing1}
              </p>
              <p className="text-xl mb-3 leading-relaxed opacity-95">
                {t.closing2}
              </p>
              <p className="text-xl leading-relaxed opacity-95">
                {t.closing3}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}