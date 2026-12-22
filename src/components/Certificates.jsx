import React, { useState } from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const CertificateCard = ({ cert, aosDelay }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Certificate Card */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        data-aos="zoom-in"
        data-aos-delay={aosDelay}
        className="text-left bg-white rounded-2xl p-5 border border-gray-200 hover:border-[#bfeaf7] hover:scale-[1.02] hover:shadow-[0_15px_40px_rgba(0,30,45,0.16)] transition-all duration-500 group w-full"
      >
        {/* Certificate Image */}
        <div className="w-full h-44 rounded-xl overflow-hidden mb-5 bg-white">
          <img
            src={cert.image}
            alt={cert.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Certificate Information */}
        <div className="flex items-start gap-4">
          <span className="text-2xl mt-0.5">
            {cert.icon}
          </span>

          <div>
            <h3 className="text-gray-900 font-bold text-sm md:text-base leading-tight mb-1">
              {cert.name}
            </h3>

            <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">
              {cert.issuer}
            </p>

            <p className="text-gray-500 text-xs mt-3 group-hover:text-sky-700 transition-colors">
              Click to view certificate →
            </p>
          </div>
        </div>
      </button>

      {/* Certificate Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-violet-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close certificate"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white text-black text-2xl font-bold flex items-center justify-center hover:bg-gray-200 transition-colors z-10"
            >
              ×
            </button>

            {/* Certificate */}
            <img
              src={cert.image}
              alt={cert.name}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};

const Certificates = () => {
  const { data: certificateItems, error } = usePortfolioData('certificates');

  return (
    <section
      id="certificates"
      className="bg-[#bfeaf7] pt-20 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >

      {/* Torn Paper Divider */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-white"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        {error && <p role="alert" className="mb-6 text-red-300">{error}</p>}

        {/* Header */}
        <div data-aos="fade-up" className="mb-12 md:mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tight">
            Certifications
          </h2>

          <p className="text-slate-950 text-base md:text-lg font-semibold max-w-lg mx-auto">
            Certifications that support my technical learning and development journey.
          </p>
        </div>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {certificateItems.map((cert, index) => (
            <CertificateCard
              key={cert.name}
              cert={cert}
              aosDelay={String((index + 1) * 100)}
            />
          ))}
        </div>

      </div>

      {/* Decorative Stars */}
      <div className="absolute top-16 left-6 md:left-16 text-black opacity-20 animate-pulse">
        <svg
          className="w-12 h-12"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>

      <div
        className="absolute bottom-20 right-8 md:right-24 text-black opacity-20 animate-pulse"
        style={{ animationDelay: '1.5s' }}
      >
        <svg
          className="w-14 h-14"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>

    </section>
  );
};

export default Certificates;