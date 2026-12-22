import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const Internships = () => {
  const { data: internships, error } = usePortfolioData('internships');

  return (
    <section
      id="internships"
      className="bg-white pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      {/* Background */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#bfeaf7]/55 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#bfeaf7]/45 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {error && <p role="alert" className="mb-6 text-red-300">{error}</p>}

        {/* Header */}
        <div data-aos="fade-up" className="mb-16">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-6 bg-white/5 backdrop-blur-sm">
            Experience
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-5">
            Internships
          </h2>

          <p className="text-white/50 text-base md:text-lg max-w-xl leading-relaxed">
            Practical industry experience through web development and full-stack internships.
          </p>
        </div>

        {/* Internship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {internships.map((internship, index) => (
            <div
              key={`${internship.organization}-${index}`}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="group rounded-2xl p-[1px] bg-gray-200 hover:bg-[#bfeaf7] transition-all duration-500"
            >
              <div className="h-full rounded-2xl bg-[#f8f7fc] backdrop-blur-md p-7 md:p-8">

                {/* Organization */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sky-700 text-xs font-bold uppercase tracking-widest mb-2">
                      Internship
                    </p>

                    <h3 className="text-2xl md:text-3xl font-black text-gray-900">
                      {internship.organization}
                    </h3>
                  </div>

                  <span className="text-slate-950/30 text-2xl font-black">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Role */}
                <h4 className="text-gray-900 font-bold text-lg mb-2">
                  {internship.role}
                </h4>

                {/* Duration */}
                <p className="text-gray-600 text-sm font-medium mb-6">
                  {internship.duration}
                </p>

                <div className="border-t border-white/10 mb-6" />

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {internship.skills?.map((skill) => (
                    <span
                      key={skill}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold text-gray-600 bg-white border border-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Technologies */}
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wider font-bold mb-3">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {internship.tech?.map((technology) => (
                      <span
                        key={technology}
                        className="internship-tech-tag px-3 py-1.5 rounded-full text-xs font-bold text-white bg-[#bfeaf7]/55 border border-[#bfeaf7]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Internships;