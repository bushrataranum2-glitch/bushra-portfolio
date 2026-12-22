import React from "react";
import { education } from "../data/portfolioData";

const Education = () => {
  const educationItems = [
    {
      level: "Bachelor's Degree",
      degree: "B.Tech – Computer Science & Engineering",
      institution: "CMR University",
      duration: "September 2024 – July 2028",
      score: "Currently Pursuing",
    },
    {
      level: "12th — PCMB",
      degree: "Science",
      institution: "St. Charles Women PU College",
      duration: "",
      score: "93%",
    },
    {
      level: "10th",
      degree: "Secondary School",
      institution: "Citizens English High School",
      duration: "",
      score: "93%",
    },
  ];

  return (
    <section
      id="education"
      className="bg-white pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div data-aos="fade-up" className="mb-16">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 bg-white backdrop-blur-sm">
            Education
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-5">
            Academic Journey
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-xl leading-relaxed">
            My academic background and the foundation behind my technical journey.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationItems.map((item, index) => (
            <div
              key={item.level}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="group rounded-2xl p-[1px] bg-gray-200 hover:bg-[#bfeaf7] transition-all duration-500"
            >
              <div className="h-full rounded-2xl bg-[#f8f7fc] backdrop-blur-md p-7">

                {/* Level */}
                <p className="text-sky-700 text-xs font-bold uppercase tracking-widest mb-4">
                  {item.level}
                </p>

                {/* Degree */}
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-3">
                  {item.degree}
                </h3>

                {/* Institution */}
                <p className="text-gray-600 font-medium mb-6">
                  {item.institution}
                </p>

                {/* Divider */}
                <div className="border-t border-gray-200 mb-5" />

                {/* Score */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    {item.level === "Bachelor's Degree"
                      ? "Status"
                      : "Percentage"}
                  </span>

                  <span className="text-gray-900 font-bold">
                    {item.score}
                  </span>
                </div>

                {/* Duration */}
                {item.duration && (
                  <p className="text-gray-500 text-xs mt-4">
                    {item.duration}
                  </p>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;