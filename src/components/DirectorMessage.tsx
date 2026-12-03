import Image from "next/image";
import React from "react";

const DirectorMessage = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28 relative overflow-hidden">
      {/* Subtle background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-[100px] opacity-50 -translate-y-1/4 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-100 rounded-full blur-[100px] opacity-40 translate-y-1/4 -translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Director's Image */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Background decorative frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-cyan-400 rounded-2xl"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-blue-600 rounded-tl-2xl"></div>

              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-300 ring-1 ring-slate-200 aspect-[4/5] bg-slate-200">
                <Image
                  src="/images/director.jpeg"
                  alt="Sweta Ohal, Managing Director"
                  fill
                  className="object-cover"
                  // Optional: Add sizes prop to help Next.js optimize the image for different viewports
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                {/* Gradient overlay for premium look */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
              </div>

              {/* Floating Name Tag / Badge */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:bottom-8 lg:right-8 bg-white rounded-xl shadow-lg p-4 border border-slate-100 text-center lg:text-left lg:w-64">
                <h4 className="text-lg font-bold text-slate-900 tracking-tight">
                  Sweta Ohal
                </h4>
                <p className="text-sm font-medium text-blue-600">
                  Executive Director
                </p>
                <p className="text-xs text-slate-400 mt-1 border-t border-slate-100 pt-1 mt-1 pt-2">
                  Grovat Health Care Pvt Ltd.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Message Content */}
          <div className="lg:col-span-7 relative">
            {/* Large Quote Mark Icon */}
            <div className="absolute -top-10 -left-4 text-[120px] leading-none font-serif text-blue-100 opacity-70 select-none pointer-events-none">
              “
            </div>

            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold tracking-wider uppercase mb-6">
                Message from the Director
              </span>

              {/* Main Heading/Mission Statement */}
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-800 leading-snug mb-8">
                At Grovat Healthcare, our mission is to improve lives by
                delivering high-quality, safe, and affordable healthcare
                solutions.
              </h2>

              {/* Body Paragraphs */}
              <div className="space-y-5 text-slate-600 leading-relaxed text-[15px] md:text-base">
                <p>
                  We believe that every medicine we develop and distribute
                  carries a responsibility to enhance patient well-being and
                  uphold the highest standards of quality and ethics.
                </p>
                <p>
                  Our success is built on innovation, scientific excellence,
                  customer trust, and the dedication of our team. We
                  continuously strive to strengthen our product portfolio,
                  expand our reach, and ensure that healthcare professionals and
                  patients receive reliable pharmaceutical solutions.
                </p>
                <p>
                  As we move forward, we remain committed to compliance,
                  continuous improvement, and sustainable growth while creating
                  long-term value for our customers, business partners,
                  employees, and society.
                </p>
                <p className="italic text-slate-500">
                  Thank you for your trust and confidence. We look forward to
                  serving you with excellence and making a meaningful
                  contribution to better healthcare.
                </p>
              </div>

              {/* Signature */}
              <div className="mt-10 border-t border-slate-200 pt-6">
                <p className="text-slate-400 mb-2 text-sm">Warm Regards,</p>
                {/* Using a script-like font style for the name to mimic a signature */}
                <h3 className="text-2xl font-serif italic text-slate-900 mb-1">
                  Sweta Ohal
                </h3>
                <p className="font-semibold text-slate-700">
                  Executive Director
                </p>
                <p className="text-sm text-slate-500">
                  Grovat Health Care Pvt Ltd.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DirectorMessage;
