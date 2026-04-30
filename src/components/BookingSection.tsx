import React from 'react';
import { Send } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

const BookingSection = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-24">
      {/* --- HEADER --- */}
      <div className="text-center mb-12">
        <p className="text-[#3ca3b3] tracking-[0.2em] text-xs font-semibold mb-2 uppercase">
          Get in Touch
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Book Your <span className="text-[#3ca3b3]">Consultation</span>
        </h2>
        <div className="w-12 h-[3px] bg-orange-500 mx-auto mt-4"></div>
      </div>

      {/* --- GRID CONTAINER: items-stretch ensures both columns are same height --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        
        {/* --- LEFT COLUMN: Image & Socials --- */}
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col h-full">
          
          {/* IMAGE SECTION: flex-1 makes this container fill all space till the socials */}
          <div className="relative flex-1 w-full min-h-[400px]">
            <img 
              src="/images/Patient consultation at Omega Pain Clinic.png" 
              alt="Doctor consulting patient" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          
          {/* SOCIAL SECTION: Pinned to bottom, no gap above it */}
          <div className="px-10 py-6 bg-white">
            <p className="text-[16px] tracking-widest text-[#a3b1bc] font-bold uppercase mb-5">
              Follow Us
            </p>
            <div className="flex gap-4">
              {[FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn].map((Icon, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:text-[#3ca3b3] hover:border-[#3ca3b3] transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: Form Card --- */}
        <div className="bg-white rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.07)] border-t-4 border-orange-500 p-8 md:p-12 flex flex-col">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Book Your Consultation</h3>
          <p className="text-gray-400 text-sm mb-10">Get in touch with our pain management team</p>

          <form className="space-y-6 flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-regular text-[#a3b1bc] uppercase tracking-wider">Full Name *</label>
                <input type="text" placeholder="Your full name" className="bg-[#f9fafb] border border-gray-100 rounded-md px-4 py-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#3ca3b3]" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-regular text-[#a3b1bc] uppercase tracking-wider">Phone Number *</label>
                <input type="text" placeholder="+91 00000 00000" className="bg-[#f9fafb] border border-gray-100 rounded-md px-4 py-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#3ca3b3]" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-regular text-[#a3b1bc] uppercase tracking-wider">Email Address</label>
              <input type="email" placeholder="your@email.com" className="bg-[#f9fafb] border border-gray-100 rounded-md px-4 py-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#3ca3b3]" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-regular text-[#a3b1bc] uppercase tracking-wider">Pain Condition / Area</label>
              <div className="relative">
                <select className="w-full bg-[#f9fafb] border border-gray-100 rounded-md px-4 py-3.5 text-sm text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#3ca3b3] appearance-none cursor-pointer">
                  <option>Select your condition</option>
                  <option>Back Pain</option>
                  <option>Neck Pain</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-regular text-[#a3b1bc] uppercase tracking-wider">Brief Description</label>
              <textarea rows={4} placeholder="Briefly describe your pain condition..." className="bg-[#f9fafb] border border-gray-100 rounded-md px-4 py-3.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#3ca3b3] resize-none"></textarea>
            </div>

            <button className="w-full mt-4 flex items-center justify-center gap-2 border-2 border-orange-500 text-orange-500 py-3.5 rounded-full font-bold text-sm hover:bg-orange-500 hover:text-white transition-all duration-300">
              <Send size={18} />
              Book Consultation
            </button>
          </form>

          <p className="text-center text-[14px] text-gray-400 mt-10 font-medium">
            In-person & Video Available · English · Hindi · Telugu
          </p>
        </div>

      </div>
    </section>
  );
};

export default BookingSection;