import React from 'react';
import Image from 'next/image';
import { Check, Phone, Truck } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Non-Surgical Treatment Options",
      description: "Avoid surgery with advanced minimally invasive procedures",
    },
    {
      title: "12+ Years Specialist Expertise",
      description: "Expert critical care & pain medicine physician",
    },
    {
      title: "Same-Day Appointments",
      description: "Urgent pain cases seen within 24 hours",
    },
    {
      title: "Comprehensive Multi-Specialty Support",
      description: "Access to oncology, orthopedics, neurology & more",
    },
    {
      title: "Quick Procedures",
      description: "Most treatments completed in 45-60 minutes, no hospital stay required",
    },
  ];

  return (
    <section className="relative w-full bg-white font-sans overflow-hidden">
      {/* Container with responsive margins/padding for a pro look */}
      <div className="max-w-[1600px] mx-auto py-12 px-4 md:py-20 md:px-12 lg:py-28 lg:px-24">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 lg:items-stretch mb-16 md:mb-24">
          
          {/* Left: Image Container */}
          <div className="w-full h-full min-h-[300px] md:min-h-[500px] relative">
            <div className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl shadow-xl shadow-gray-100">
              <Image
                src="/images/whychooseus.png" 
                alt="Medical Team"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="w-full flex flex-col justify-center space-y-6 md:space-y-8">
            <div className="space-y-3 text-center lg:text-left">
              <span className="text-[#E87722] font-black text-[12px] md:text-sm tracking-[0.2em] uppercase">
                WHY CHOOSE US
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
                Why Patients Trust <br className="hidden md:block" />
                <span className="text-[#289eb0]">Omega Hospitals Pain Clinic</span>
              </h2>
            </div>

            <div className="space-y-8 md:space-y-10 pt-4">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-4 md:gap-6 group">
                  <div className="bg-[#EAF6F8] w-12 h-12 md:w-14 md:h-14 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-sm group-hover:bg-[#289eb0] transition-colors duration-300">
                    <div className="w-6 h-6 md:w-7 md:h-7 border-2 border-[#289eb0] group-hover:border-white rounded-full flex items-center justify-center">
                      <Check className="text-[#289eb0] group-hover:text-white" size={14} strokeWidth={4} />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-800 text-[18px] md:text-[20px]">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-10 lg:p-12 flex flex-col xl:flex-row items-center justify-between gap-6 md:gap-8 border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
          <div className="text-center xl:text-left space-y-1">
            <h4 className="text-lg md:text-2xl font-bold text-slate-900">
              Ready to reclaim your life?
            </h4>
            <p className="text-gray-500 text-xs md:text-base">
              Book a pain consultation today for effective relief.
            </p>
          </div>
          
          {/* UPDATED: SIDE BY SIDE ON MOBILE */}
          <div className="flex flex-row gap-2 sm:gap-4 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none bg-[#289eb0] hover:bg-[#228696] text-white px-3 sm:px-8 py-3.5 rounded-full flex items-center justify-center gap-2 font-bold transition-all shadow-lg active:scale-95 text-[10px] xs:text-[12px] sm:text-base whitespace-nowrap">
              <Phone size={14} className="sm:w-5 sm:h-5" fill="white" />
              <span>Call Now</span>
            </button>
            <button className="flex-1 sm:flex-none bg-[#E87722] hover:bg-[#d16a1e] text-white px-3 sm:px-8 py-3.5 rounded-full flex items-center justify-center gap-2 font-bold transition-all shadow-lg active:scale-95 text-[10px] xs:text-[12px] sm:text-base whitespace-nowrap">
              <Truck size={14} className="sm:w-5 sm:h-5" fill="white" />
              <span>Emergency</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;