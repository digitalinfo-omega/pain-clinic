"use client";

import React, { useRef, useEffect } from "react";
import { Calendar, PhoneCall, ArrowRight } from "lucide-react"; // Added ArrowRight

const AboutDoctor = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-[#F3F8F9] overflow-hidden font-sans">
      <div className="py-16 px-6 lg:py-[120px] lg:px-[100px] max-w-[1600px] mx-auto relative">
        
        {/* --- DECORATIVE ELEMENTS --- */}
        <div className="absolute top-[80px] left-[100px] w-1/3 h-[1px] bg-gray-200 hidden xl:block">
          <div className="absolute -left-1 -top-1 w-2.5 h-2.5 bg-[#289EB0] rounded-full" />
        </div>
        <div className="absolute bottom-[80px] right-[100px] w-1/4 h-[1px] bg-gray-200 hidden xl:block">
          <div className="absolute -right-1 -top-1 w-2.5 h-2.5 bg-[#289EB0] rounded-full" />
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* --- LEFT CONTENT --- */}
          <div className="w-full lg:max-w-[750px] space-y-8 md:space-y-10 z-10 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold text-[#1A1A1A] leading-tight">
                Experience expert pain care led by
              </h2>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#289EB0] tracking-tight">
                Dr. Mahati Priyadarshini
              </h1>
            </div>

            <p className="text-gray-600 text-sm md:text-base lg:text-[17px] leading-relaxed font-medium">
              (MD Anesthesiology, IDCCM) at Omega Hospitals Gachibowli. Our Pain
              Clinic combines advanced interventional techniques,
              state-of-the-art technology, and the comprehensive support of a
              1000+ bed NABH-accredited multi-specialty hospital to deliver
              lasting pain relief and restored mobility.
            </p>

            {/* BUTTONS: Side-by-Side with Arrows */}
            <div className="flex flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-6 pt-2">
              <button className="group flex-1 sm:flex-none bg-[#E67E22] hover:bg-[#d16a1a] text-white px-3 sm:px-8 py-3.5 sm:py-4 rounded-full flex items-center justify-center gap-2 font-bold transition-all shadow-lg shadow-orange-500/20 text-[10px] sm:text-sm uppercase tracking-widest whitespace-nowrap">
                <Calendar size={16} className="hidden xs:block" />
                <span>Book Now</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
              
              <button className="group flex-1 sm:flex-none bg-[#0060AA] hover:bg-[#004a80] text-white px-3 sm:px-8 py-3.5 sm:py-4 rounded-full flex items-center justify-center gap-2 font-bold transition-all text-[10px] sm:text-sm uppercase tracking-widest shadow-sm whitespace-nowrap">
                <PhoneCall size={16} className="hidden xs:block" />
                <span>Call Us</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* STATS ROW: Side-by-Side on Mobile */}
            <div className="flex flex-row items-start justify-between lg:justify-start gap-2 sm:gap-12 lg:gap-16 pt-10 border-t border-gray-200/80">
              <div className="flex flex-col items-center lg:items-start flex-1">
                <span className="text-[24px] md:text-[32px] lg:text-[40px] font-bold text-gray-900 leading-none">
                  17
                </span>
                <span className="text-[12px] lg:text-[14px] font-medium text-orange-500 uppercase tracking-widest mt-2 text-center lg:text-left">
                  Years Experience
                </span>
              </div>
              
              <div className="h-10 w-[1px] bg-gray-300 self-center" />
              
              <div className="flex flex-col items-center lg:items-start flex-1">
                <span className="text-[24px] md:text-[32px] lg:text-[40px] font-bold text-gray-900 leading-none">
                  NABH
                </span>
                <span className="text-[12px] lg:text-[14px] font-medium text-orange-500 uppercase tracking-widest mt-2 text-center lg:text-left">
                  Accredited
                </span>
              </div>

              <div className="h-10 w-[1px] bg-gray-300 self-center" />

              <div className="flex flex-col items-center lg:items-start flex-1">
                <span className="text-[24px] md:text-[32px] lg:text-[40px] font-bold text-gray-900 leading-none">
                  24/7
                </span>
                <span className="text-[12px] lg:text-[14px] font-medium text-orange-500 uppercase tracking-widest mt-2 text-center lg:text-left">
                  Emergency Care
                </span>
              </div>
            </div>
          </div>

          {/* --- RIGHT MEDIA (VIDEO) --- */}
          <div className="w-full lg:w-auto relative flex justify-center mt-12 lg:mt-0">
            <div className="absolute -top-6 -right-6 w-24 h-24 lg:w-32 lg:h-32 border-t-2 border-r-2 border-[#289EB0]/30 rounded-tr-[40px] pointer-events-none z-0" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 lg:w-32 lg:h-32 border-b-2 border-l-2 border-orange-400/30 rounded-bl-[40px] pointer-events-none z-0" />

            <div className="relative rounded-[20px] overflow-hidden shadow-2xl bg-[#0060AA] p-2 md:p-2 z-10 w-full max-w-[520px] lg:w-[620px]">
              <div className="rounded-[1.2rem] overflow-hidden relative aspect-[3/4] w-full">
                <video
                  ref={videoRef}
                  controls
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="videos/ICUPainControl.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctor;