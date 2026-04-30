import React from 'react';
import Image from 'next/image';
import { Check, Phone, Van, Zap } from 'lucide-react';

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
    <section className="py-16 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-12">
          
          {/* Left: Image Container */}
          <div className="w-full lg:w-1/2">
            <div className="relative h-[500px] w-full overflow-hidden rounded-sm">
              <Image
                src="/images/whychooseus.png" 
                alt="Medical Team"
                fill
                className="object-cover object-left"
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <span className="text-[#E87722] font-bold text-sm tracking-widest uppercase">
              WHY CHOOSE US
            </span>
            
            <h2 className="text-3xl md:text-4xl font-normal text-slate-800 leading-tight">
              Why Patients Trust <span className="text-[#289eb0] font-medium">Omega Hospitals Pain Clinic</span>
            </h2>

            <div className="space-y-8 pt-4">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-5">
                  {/* Updated Icon Container to match "Circle inside Square" Design */}
                  <div className="mt-1 bg-[#EAF6F8] w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center">
                    <div className="w-6 h-6 border border-[#289eb0] rounded-full flex items-center justify-center">
                      <Check className="text-[#289eb0]" size={12} strokeWidth={4} />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-slate-800 text-[15px]">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="bg-gray-50/80 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-100">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-slate-800">
              Book Pain Consultation Today
            </h4>
            <p className="text-gray-500 text-sm">
              Get fast, effective relief tailored to your needs.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#289eb0] hover:bg-[#228696] text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold transition-all">
              <Phone size={18} fill="currentColor" />
              Call: +91-9849022121
            </button>
            <button className="bg-[#E87722] hover:bg-[#d16a1e] text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold transition-all">
              <Van size={18} fill="currentColor" />
              Emergency: 040 25552555
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;