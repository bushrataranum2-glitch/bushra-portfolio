import React from 'react';
import { technicalSkills } from '../data/portfolioData';

const SkillProgress = ({ name, level }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <span className="text-gray-800 text-sm font-semibold tracking-wide">{name}</span>
      <span className="text-sky-700 text-xs font-bold font-mono">{level}%</span>
    </div>
    <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden border border-gray-200">
      <div 
        className="h-full bg-gradient-to-r from-sky-700 to-[#bfeaf7] rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

const SkillCard = ({ category, index }) => (
  <div 
    data-aos="fade-up"
    data-aos-delay={index * 100}
    className="bg-white border border-gray-200 rounded-2xl p-6 hover:scale-[1.02] hover:border-[#bfeaf7] hover:shadow-[0_20px_50px_rgba(0,80,110,0.12)] transition-all duration-500"
  >
    <h3 className="text-gray-900 text-lg font-black tracking-tight mb-6 pb-2 border-b border-gray-200 uppercase">
      {category.title}
    </h3>
    <div>
      {category.skills.map((skill) => (
        <SkillProgress key={skill.name} name={skill.name} level={skill.level} />
      ))}
    </div>
  </div>
);

const TechnicalSkills = () => {
  return (
    <section id="skills" className="bg-white pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      {/* Background visual elements */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#bfeaf7]/55 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#bfeaf7]/45 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <div className="inline-block border border-[#bfeaf7] rounded-full px-5 py-1.5 text-sm text-sky-800 font-bold mb-6 shadow-sm bg-[#bfeaf7]/55">
            Technical Stack
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4 uppercase">
            My Skillset
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            A comprehensive overview of my programming languages, frameworks, databases, and engineering concepts.
          
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {technicalSkills.categories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechnicalSkills;
