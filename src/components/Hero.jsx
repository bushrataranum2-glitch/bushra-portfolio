import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { heroContent, socialLinks } from '../data/portfolioData';

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out',
    });

  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">

      {/* =====================================================
          DESKTOP SOCIAL BAR
      ===================================================== */}
      <div className="hidden lg:flex items-center gap-6 absolute left-6 bottom-6 z-50">

        {/* ================= GITHUB ================= */}
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-white/70
            hover:text-white
            transition-all
            duration-300
            hover:scale-125
          "
          aria-label="GitHub"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              fillRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483-.008-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688.103-.253.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              clipRule="evenodd"
            />
          </svg>
        </a>

        {/* ================= LINKEDIN ================= */}
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-white/70
            hover:text-white
            transition-all
            duration-300
            hover:scale-125
          "
          aria-label="LinkedIn"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.762 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>

        {/* ================= X / TWITTER ================= */}
        <a
          href={socialLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-white/70
            hover:text-[#bfeaf7]
            transition-all
            duration-300
            hover:scale-125
          "
          aria-label="Twitter"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.963 6.817H1.684l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
          </svg>
        </a>

      </div>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}
      <div
        className="
          absolute inset-0
          z-20
          px-6
          pt-24
          md:pt-28
          md:px-12
          max-w-7xl
          mx-auto
          flex items-start
          text-left
          w-full
        "
      >

        <div className="flex flex-col items-start text-left max-w-xl w-full">

          {/* ================= MOBILE SOCIALS ================= */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex items-center gap-4 mb-4 lg:hidden"
          >

            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white"
            >
              GitHub
            </a>

            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-[#bfeaf7]"
            >
              Twitter
            </a>

          </div>

          {/* ================= HEADING ================= */}
          <div
            className="relative z-30 flex items-center gap-4 mb-4 text-[11px] md:text-sm tracking-[0.35em] text-white uppercase opacity-100"
          >
            <span>{heroContent.greeting}</span>
            <span className="w-16 md:w-20 h-px bg-[#bfeaf7]" />
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-white text-6xl md:text-8xl lg:text-9xl leading-[0.8] font-serif font-bold tracking-tight mb-7 drop-shadow-lg"
          >
            <span className="block">{heroContent.firstName}</span>
            <span className="block text-[#bfeaf7]">{heroContent.lastName}</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-white text-[10px] md:text-sm tracking-[0.28em] uppercase mb-6"
          >
            {heroContent.role}
          </p>

          {/* ================= SUBTITLE ================= */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="
              text-white
              text-sm
              md:text-lg
              font-semibold
              mb-8
              max-w-md
              drop-shadow-md
            "
          >
            {heroContent.subtitle}
          </p>

          {/* ================= BUTTONS ================= */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-row flex-wrap items-center gap-3 w-full"
          >

            {/* VIEW MY WORK */}
            <a
              href={heroContent.ctaPrimary.href}
              className="
                px-4 py-2
                md:px-6 md:py-2
                text-xs md:text-base
                rounded-full
                bg-[#bfeaf7]
                text-[#063b57]
                font-semibold
                hover:bg-sky-200
                transition-all
                duration-300
                transform
                hover:scale-105
                shadow-md
              "
            >
              {heroContent.ctaPrimary.text}
            </a>

            {/* CONTACT ME */}
            <a
              href="#contact"
              className="
                px-4 py-2
                md:px-6 md:py-2
                text-xs md:text-base
                rounded-full
                bg-black/40
                border border-white
                text-white
                font-semibold
                hover:bg-black/60
                transition-all
                duration-300
                backdrop-blur-md
              "
            >
              Contact Me
            </a>

            {/* RESUME */}
            <a
              href={heroContent.ctaResume.href}
              download
              className="
                px-4 py-2
                md:px-6 md:py-2
                text-xs md:text-base
                rounded-full
                bg-transparent
                border border-white/50
                text-white
                font-semibold
                hover:bg-[#0284c7]
                hover:text-white
                transition-all
                duration-300
                backdrop-blur-md
                flex items-center gap-2
              "
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293L19 8.707V19a2 2 0 01-2 2z"
                />
              </svg>

              {heroContent.ctaResume.text}
            </a>

          </div>

        </div>
      </div>

      {/* =====================================================
          SCROLL INDICATOR
      ===================================================== */}
      <div
        data-aos="fade-up"
        data-aos-delay="800"
        className="
          hidden md:block
          absolute
          bottom-8
          left-1/2
          transform
          -translate-x-1/2
          z-20
          pointer-events-none
        "
      >
        <div className="animate-bounce">

          <svg
            className="w-6 h-6 text-white drop-shadow-md"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>

        </div>
      </div>

    </section>
  );
};

export default Hero;