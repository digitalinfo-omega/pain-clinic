import React from 'react';
import Image from 'next/image';
import { Phone, Calendar, Send, ChevronDown, BookOpen } from 'lucide-react';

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
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container mx-auto px-6 py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Content Column */}
        <div className="w-full lg:w-1/2 text-white space-y-8">
          <div className="inline-block border border-gray-400 rounded-full px-4 py-1.5 bg-black/20 backdrop-blur-sm">
            <span className="text-[10px] uppercase tracking-widest font-semibold flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              NABH ACCREDITED - GACHIBOWLI, HYDERABAD
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-serif leading-[1.1]">
            Advanced Pain <br /> 
            Management & Relief at <br />
            <span className="text-[#00A3AD] italic">Omega Hospitals</span>
          </h1>

          <p className="text-lg md:text-xl font-light max-w-xl leading-relaxed text-gray-100">
            Non-surgical solutions for chronic pain, back pain, pelvic pain & joint pain. 
            <span className="font-semibold"> Reclaim your life without limits.</span>
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-[#E87722] hover:bg-[#d16a1e] transition-colors px-6 py-3.5 rounded-full flex items-center gap-3 font-medium">
              <Calendar size={18} />
              Book Consultation
              <span className="ml-1">→</span>
            </button>
            <button className="bg-white/90 hover:bg-white text-gray-800 px-6 py-3.5 rounded-full flex items-center gap-3 font-medium transition-colors shadow-lg">
              <Phone size={18} className="fill-current" />
              040 25552555
            </button>
          </div>
        </div>

        {/* Right Form Card Column */}
        <div className="w-full max-w-[480px]">
          <div className="bg-white rounded-[2rem] p-8 shadow-2xl relative">
            {/* Top accent line */}
            <div className="absolute top-0 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-[#E87722] to-transparent" />
            
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Book Your Consultation</h2>
              <p className="text-gray-500 text-sm">Get in touch with our pain management team</p>
            </div>

            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name *</label>
                  <input 
                    type="text" 
                    placeholder="Your full name" 
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Phone Number *</label>
                  <input 
                    type="tel" 
                    placeholder="+91 00000 00000" 
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Location</label>
                <div className="relative">
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-gray-600">
                    <option>choose a location</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400" size={16} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pain Condition / Area</label>
                <div className="relative">
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-gray-600">
                    <option>Select your condition</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 text-gray-400" size={16} />
                </div>
              </div>

              <button className="w-full bg-[#E87722] hover:bg-[#d16a1e] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-transform active:scale-[0.98] mt-4 shadow-lg shadow-orange-500/20">
                <Send size={18} />
                Book Consultation
              </button>
            </form>

            <p className="mt-8 text-center text-[11px] text-gray-500 font-medium">
              In-person & Video Available · English · Hindi · Telugu
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Right Sidebar Tab */}
      <div className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 bg-[#33A2B5] text-white py-6 px-3 rounded-l-3xl flex-col items-center gap-4 cursor-pointer hover:pr-4 transition-all z-50 shadow-xl">
        <div className="[writing-mode:vertical-lr] rotate-180 text-xs font-bold tracking-widest uppercase">
          Book an Appointment
        </div>
        <div className="bg-white/20 p-1.5 rounded-md">
          <BookOpen size={18} />
        </div>
      </div>
    </section>
  );
};

export default Hero;