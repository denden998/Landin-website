import { motion } from 'motion/react';
import type { Language } from '../App';
import mckinsey from 'figma:asset/33e9f72695701b2bc6bbc098dbbd9274ac8fe692.png';
import pwc from 'figma:asset/45cc7c3eef16c4c2596d140a1e11c067d6fad254.png';
import gucci from 'figma:asset/f2c0295470279ef67b102eac31d2addb8a6a39d0.png';
import chanel from 'figma:asset/768a6917f2362e8cd5fefe7f6edeac1079888e13.png';
import apple from 'figma:asset/97a887aab26998a72fda282455d4132f11b54bbf.png';
import citi from 'figma:asset/3e70d836ae011c2d300965dd8c4bed1aae1b1b44.png';
import cocacola from 'figma:asset/0c75c83e4be1188479e4c617ff952a7ca5dc2277.png';
import dior from 'figma:asset/ab31984653c5afa24ee2feda5aae8c4f6de20b03.png';
import goldmansachs from 'figma:asset/9fb8e906854e60f2881c58a80298dfd878daeb36.png';
import google from 'figma:asset/be498808f200381ec06562775e2950ebc1d4063d.png';
import amazon from 'figma:asset/4c19924c42f9cbbcb5daf7c32635abf1f29f647d.png';
import nvidia from 'figma:asset/47f1605007a0d34051c73b9e6a2f58cd46320612.png';
import xiaomi from 'figma:asset/7af360f29709508d67382502e5ab4e40d64cf98c.png';
import jpmorgan from 'figma:asset/ac87c2bff8fe93d5e915d37ebb2f59b109967312.png';
import disney from 'figma:asset/4b03a7fa8ff4de5ebbee6803eda13e506d18c95a.png';
import xiaohongshu from 'figma:asset/200c826dd4c3fc4dfae6f9bbe1ef145551111b12.png';
import tiktok from 'figma:asset/23739bb8c257e76598939f2f873c2af197df83eb.png';
import kpmg from 'figma:asset/cebd88cc2027c551c28808c46082ee7c242eb759.png';

const translations = {
  zh: {
    title: '企业资源',
    subtitle: '与全球顶尖企业建立合作关系，为您打开职业大门',
  },
  en: {
    title: 'Our Partner Companies',
    subtitle: 'Collaborating with world-leading companies to open career doors for you',
  },
};

const companies = [
  { name: 'McKinsey & Company', logo: mckinsey },
  { name: 'Goldman Sachs', logo: goldmansachs },
  { name: 'J.P. Morgan', logo: jpmorgan },
  { name: 'PwC', logo: pwc },
  { name: 'KPMG', logo: kpmg },
  { name: 'Citi', logo: citi },
  { name: 'Google', logo: google },
  { name: 'Apple', logo: apple },
  { name: 'Amazon', logo: amazon },
  { name: 'Nvidia', logo: nvidia },
  { name: 'Xiaomi', logo: xiaomi },
  { name: 'TikTok', logo: tiktok },
  { name: 'Xiaohongshu', logo: xiaohongshu },
  { name: 'Gucci', logo: gucci },
  { name: 'Chanel', logo: chanel },
  { name: 'Dior', logo: dior },
  { name: 'Coca-Cola', logo: cocacola },
  { name: 'Walt Disney', logo: disney },
];

interface CompanyLogosProps {
  language: Language;
}

export function CompanyLogos({ language }: CompanyLogosProps) {
  const t = translations[language];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4" style={{ fontWeight: 600 }}>
            {t.title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto" style={{ fontWeight: 300 }}>
            {t.subtitle}
          </p>
        </div>

        {/* Logo Wall */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5 items-center">
            {companies.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="flex items-center justify-center"
              >
                <div className="bg-white p-4 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all duration-300 w-full h-20 flex items-center justify-center group">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="max-w-full max-h-full object-contain transition-all duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm md:text-base">
            {language === 'zh' 
              ? '已帮助数百位留学生成功进入梦想企业' 
              : 'Helped hundreds of students land their dream jobs at top companies'}
          </p>
        </div>
      </div>
    </section>
  );
}