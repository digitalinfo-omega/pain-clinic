import React from "react";
import Image from "next/image";
import { Phone, Calendar, Send, ChevronDown, BookOpen } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[700px] w-full flex items-center overflow-hidden font-sans">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/banner/HerobannerPainClinic.png" // Replace with your image path
          alt="Doctor and patient consultation"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60 lg:bg-black/40" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
        {/* Left Content Column */}
        <div className="w-full lg:w-1/2 text-white space-y-6 lg:space-y-8 text-center lg:text-left">
          <div className="inline-block border border-gray-400 rounded-full px-3 py-1 lg:px-4 lg:py-1.5 bg-black/20 backdrop-blur-sm">
            <span className="text-[10px] sm:text-[14px] uppercase tracking-widest font-semibold flex items-center justify-center lg:justify-start gap-2">
              <span className="h-4 w-4 rounded-full bg-orange-500 animate-pulse" />
              NABH ACCREDITED - GACHIBOWLI, HYDERABAD
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-tight lg:leading-[1.1]">
            Advanced Pain <br className="hidden sm:block" />
            Management & Relief at <br className="hidden sm:block" />
            <span className="text-[#00A3AD] italic">Omega Hospitals</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-light max-w-xl mx-auto lg:mx-0 leading-relaxed text-gray-100">
            Non-surgical solutions for chronic pain, back pain, pelvic pain &
            joint pain.
            <span className="font-semibold text-white">
              {" "}
              Reclaim your life without limits.
            </span>
          </p>

          {/* SIDE BY SIDE BUTTONS ON MOBILE: flex-row used instead of flex-col */}
          <div className="flex flex-row items-center justify-center lg:justify-start gap-2 sm:gap-4 pt-4">
            <button className="flex-1 sm:flex-none bg-[#E87722] hover:bg-[#d16a1e] transition-all px-3 sm:px-8 py-3 rounded-full flex items-center justify-center gap-2 font-bold text-[11px] sm:text-sm lg:text-base shadow-lg active:scale-95 whitespace-nowrap">
              <Calendar size={14} className="sm:w-[18px] sm:h-[18px]" />
              Book Consultation
            </button>
            <button className="flex-1 sm:flex-none bg-white/90 hover:bg-white text-gray-800 px-3 sm:px-8 py-3 rounded-full flex items-center justify-center gap-2 font-bold transition-colors shadow-lg active:scale-95 text-[11px] sm:text-sm lg:text-base whitespace-nowrap">
              <Phone
                size={14}
                className="text-[#E87722] sm:w-[18px] sm:h-[18px]"
              />
              040 25552555
            </button>
          </div>
        </div>

        {/* Right Form Card Column - BIGGER on Desktop */}
        <div className="w-full lg:max-w-[540px]">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 lg:p-12 shadow-2xl relative">
            {/* Top accent line */}
            <div className="absolute top-0 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-[#E87722] to-transparent" />

            <div className="mb-6 lg:mb-10">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
                Book Your Consultation
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm lg:text-base">
                Get in touch with our pain management team
              </p>
            </div>

            <form className="space-y-4 lg:space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                <div className="space-y-1.5">
                  <label className="text-[14px] font-bold text-black uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 lg:py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A3AD]/20 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[14px] font-bold text-black uppercase tracking-wider">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 lg:py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A3AD]/20 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[14px] font-bold text-black uppercase tracking-wider">
                  Select Location
                </label>
                <div className="relative">
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 lg:py-4 text-[18px] font-normal appearance-none focus:outline-none focus:ring-2 focus:ring-[#00A3AD]/20 text-gray-600 cursor-pointer">
  <option value="">Choose a location</option>
  <option value="gachibowli">Gachibowli, Hyderabad</option>
  <option value="banjara-hills">Banjara Hills, Hyderabad</option>
</select>
                  <ChevronDown
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    size={18}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[14px] font-bold text-black uppercase tracking-wider">
                  Pain Condition / Area
                </label>
                <div className="relative">
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 lg:py-4 text-[18px] font-normal appearance-none focus:outline-none focus:ring-2 focus:ring-[#00A3AD]/20 text-gray-600 cursor-pointer">
                    <option value="">Select your condition</option>
                    <option>Back Pain</option>
                    <option>Joint Pain</option>
                  </select>
                  <ChevronDown
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    size={18}
                  />
                </div>
              </div>

              <button className="w-full bg-[#E87722] hover:bg-[#d16a1e] text-white font-bold py-4 lg:py-5 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] mt-4 shadow-lg shadow-orange-500/20 text-sm lg:text-lg">
                <Send size={20} />
                Book Consultation
              </button>
            </form>
<p className="mt-8 text-center text-[16px] text-gray-500 font-medium">
  In-person & Video Available · English · Hindi · Telugu
</p>
          </div>
        </div>
      </div>

      {/* Sticky Right Sidebar Tab */}
      <div className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 bg-[#33A2B5] text-white py-8 px-3 rounded-l-[2.2rem] flex-col items-center gap-6 cursor-pointer hover:pr-8 transition-all z-50 shadow-2xl border-l border-y border-white/20 group">
        <div className="[writing-mode:vertical-lr] rotate-180 text-sm lg:text-base font-bold tracking-widest uppercase group-hover:tracking-[0.3em] transition-all">
          Book an Appointment
        </div>
        <div className="bg-white/20 p-2.5 rounded-full group-hover:bg-white group-hover:text-[#33A2B5] transition-all">
          <BookOpen size={24} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
