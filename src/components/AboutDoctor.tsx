"use client";

import React, { useRef, useEffect } from "react";
import { Calendar, PhoneCall } from "lucide-react";

const AboutDoctor = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Handle autoplay policy restrictions
          });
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
      {/* 60px Padding on all sides */}
      <div className="p-[100px] max-w-[1500px] mx-auto relative">
        {/* --- Decorative Elements (Design Consistency) --- */}
        <div className="absolute top-[60px] left-[100px] w-1/2 h-[1px] bg-gray-200 hidden lg:block">
          <div className="absolute -left-1 -top-1 w-2.5 h-2.5 bg-[#289EB0] rounded-full" />
        </div>
        <div className="absolute bottom-[60px] right-[100px] w-1/3 h-[1px] bg-gray-200 hidden lg:block">
          <div className="absolute -right-1 -top-1 w-2.5 h-2.5 bg-[#289EB0] rounded-full" />
        </div>
        <div className="absolute top-1/2 left-4 w-1 h-10 bg-[#289EB0]/20 -translate-y-1/2" />
        <div className="absolute top-1/2 right-4 w-1 h-10 bg-[#289EB0]/20 -translate-y-1/2" />
        <div className="absolute top-[20px] left-1/2 -translate-x-1/2 w-8 h-[3px] bg-[#289EB0]/30 rounded-full" />
        <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-8 h-[3px] bg-[#289EB0]/30 rounded-full" />

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* --- LEFT CONTENT --- */}
          <div className="w-full lg:w-3/5 space-y-10 z-10">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#1A1A1A] leading-tight">
                Experience expert pain care led by
              </h2>
              <h1 className="text-5xl md:text-6xl font-bold text-[#289EB0] tracking-tight">
                Dr. Mahati Priyadarshini
              </h1>
            </div>

            <p className="text-gray-600 text-[16px] leading-relaxed max-w-2xl font-medium">
              (MD Anesthesiology, IDCCM) at Omega Hospitals Gachibowli. Our Pain
              Clinic combines advanced interventional techniques,
              state-of-the-art technology, and the comprehensive support of a
              1000+ bed NABH-accredited multi-specialty hospital to deliver
              lasting pain relief and restored mobility.
            </p>

            <div className="flex flex-wrap gap-5 pt-2">
              <button className="bg-[#E67E22] hover:bg-[#d16a1a] text-white px-9 py-4 rounded-full flex items-center gap-3 font-bold transition-all shadow-lg shadow-orange-500/20 text-sm uppercase tracking-wider">
                <Calendar size={18} />
                Book Consultation →
              </button>
              <button className="bg-[#0060AA] hover:bg-[#004a80] text-white px-9 py-4 rounded-full flex items-center gap-3 font-bold transition-all text-sm uppercase tracking-wider shadow-sm">
                <PhoneCall size={18} />
                040 25552555
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-14 pt-10 border-t border-gray-200/80">
              <div className="flex flex-col">
                <span className="text-[36px] font-bold text-gray-900 leading-none">
                  17
                </span>
                <span className="text-[11px] font-bold text-orange-500 uppercase tracking-widest mt-2">
                  Years Experience
                </span>
              </div>
              <div className="h-12 w-[1.5px] bg-gray-300" />
              <div className="flex flex-col">
                <span className="text-[36px] font-bold text-gray-900 leading-none">
                  NABH
                </span>
                <span className="text-[11px] font-bold text-orange-500 uppercase tracking-widest mt-2">
                  Accredited
                </span>
              </div>
              <div className="h-12 w-[1.5px] bg-gray-300" />
              <div className="flex flex-col">
                <span className="text-[36px] font-bold text-gray-900 leading-none">
                  24/7
                </span>
                <span className="text-[11px] font-bold text-orange-500 uppercase tracking-widest mt-2">
                  Emergency Care
                </span>
              </div>
            </div>
          </div>

          {/* --- RIGHT MEDIA (VIDEO) --- */}
          <div className="w-full lg:w-2/5 relative flex justify-center lg:justify-end">
            {/* Design Brackets - Pinned to Video Card */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-[#289EB0]/30 rounded-tr-[40px] pointer-events-none z-0" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 border-b-2 border-l-2 border-orange-400/30 rounded-bl-[40px] pointer-events-none z-0" />

            {/* VIDEO CARD: LOCKED SIZE w-[350px] md:w-[420px] */}
            <div className="relative rounded-[1.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.18)] bg-[#0060AA] p-3 z-10">
              <div className="rounded-[1rem] overflow-hidden relative aspect-[4/5] w-[350px] md:w-[420px]">
                {/* Stock Medical Video with Controls */}
                <video
                  ref={videoRef}
                  controls
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="videos/ICUPainControl.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Subtle overlay to soften video colors for premium look */}
                <div className="absolute inset-0 bg-[#289EB0]/5 pointer-events-none" />
              </div>
            </div>

            {/* Accent Details around video */}
            <div className="absolute -bottom-12 right-0 w-16 h-8 border-b-2 border-r-2 border-orange-500/40 rounded-br-2xl" />
            <div className="absolute inset-0 -z-10 bg-[#289EB0]/5 blur-[100px] rounded-full scale-75" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctor;
