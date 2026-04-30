"use client";

import { useState } from "react";
import {
  Ambulance,
  PhoneCall,
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  MapPin,
  Contact2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// --- DATA ---
const cities = [
  "Please select a center",
  "Omega Hospitals Gachibowli",
  "Omega Hospitals Banjara Hills",
  "Omega Hospitals Vizag",
  "Omega Hospitals Guntur",
  "Omega Hospitals Vijayawada",
  "Omega Hospitals Bhimavaram",
  "Omega Hospitals Kurnool",
  "Omega Hospitals Surat",
  "Omega Hospitals Karimnagar",
  "Omega Hospitals Dehradun",
  "Omega Hospitals Tirupati",
  "Omega Hospitals Yamunagar",
  "Omega Hospitals Jabalpur",
];

const centreOfExcellence = [
  "Surgical Oncology", "Medical Oncology", "Radiation Oncology", "Hemato-Oncology and BMT",
  "Cardiology", "Cardiothoracic Surgery", "Critical Care", "Dental Services",
  "Dermatology", "ENT", "Emergency Medicine", "Gastroenterology",
  "General Medicine", "General Surgery", "Gynaecology", "Nephrology",
  "Neurology", "Neurosurgery", "Nuclear Medicine", "Orthopaedics",
  "Psychiatry", "Pulmonology", "Urology", "Vascular Surgery"
];

const ourServices = [
  "Diagnostics & Imaging", "Laboratory Services", "Pharmacy 24/7", "Health Checkups",
  "Home Care Services", "Physiotherapy", "Blood Bank", "Ambulance Services"
];

const cancerTypes = [
  "Breast Cancer", "Lung Cancer", "Oral Cancer", "Cervical Cancer",
  "Prostate Cancer", "Stomach Cancer", "Blood Cancer", "Brain Tumor"
];

// --- REUSABLE COMPONENTS ---
const NavItemWithArrow = ({ label }: { label: string }) => (
  <Link
    href="#"
    className="group/item flex items-center justify-between py-2.5 px-3 text-[14px] font-medium text-gray-600 border-b border-orange-50/50 hover:bg-blue-50 hover:text-[#0060AA] transition-all duration-200 rounded-lg"
  >
    <span className="truncate pr-2">{label}</span>
    <div className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-300 bg-[#0060AA] p-1 rounded-full shadow-md">
      <ArrowRight size={12} className="text-white" />
    </div>
  </Link>
);

const MobileAccordion = ({ title, items }: { title: string; items: string[] }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-sm font-bold uppercase tracking-tight text-gray-700"
      >
        {title}
        <ChevronDown size={16} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="grid grid-cols-1 gap-1 pb-4 px-2">
          {items.map((item) => (
            <Link key={item} href="#" className="py-2 text-[13px] text-gray-500 hover:text-[#0060AA] flex items-center gap-2">
              <ArrowRight size={12} className="text-[#0060AA]" /> {item}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm font-sans">
      
      {/* --- MOBILE TWO-ROW HEADER (Matches your image exactly) --- */}
      <div className="lg:hidden flex flex-col px-4 py-3 gap-4 border-b">
        {/* Row 1: Logo and Action Icons */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <Image
              src="/images/OmegaHospitals-GN-Logo.png"
              alt="Omega Logo"
              width={120}
              height={40}
              className="h-auto w-28 md:w-32"
            />
          </div>

          <div className="flex items-center gap-3">
            <ShoppingCart size={22} className="text-[#299FB1] cursor-pointer" />
            <User size={22} className="text-[#299FB1] cursor-pointer" />
            <div className="border">
               <Contact2 size={20} className="text-[#299FB1]" />
            </div>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="bg-[#0060AA] p-1.5 rounded"
            >
              {mobileMenuOpen ? <X size={20} className="text-black" /> : <Menu size={20} className="text-white" />}
            </button>
          </div>
        </div>

        {/* Row 2: Callback Button and Center Dropdown */}
        <div className="flex items-center gap-3">
           <button className="text-[#0060AA] border border-[#0060AA] px-4 py-2 rounded-full text-[12px] font-bold uppercase hover:bg-[#0060AA] hover:text-white transition-all">
              Request a Callback
            </button>
          <div className="relative flex-1">
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-[11px] text-gray-700 font-medium appearance-none outline-none bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* --- DESKTOP TOP BAR (Alignment Fixed with mx-auto) --- */}
      <div className="hidden lg:block border-b py-4">
        <div className="max-w-[1800px] mx-auto px-6 flex items-center justify-between gap-4">
          <div className="flex-shrink-0">
            <Image src="/images/OmegaHospitals-GN-Logo.png" alt="Logo" width={160} height={50} className="w-44 h-auto" />
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative group">
              <MapPin size={24} className="absolute left-3 top-3.5 text-[#299FB1] z-10" />
              <select className="bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-12 py-3 text-[15px] font-semibold outline-none text-gray-700 appearance-none min-w-[350px] cursor-pointer">
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <ChevronDown size={20} className="absolute right-4 top-4 text-[#299FB1]" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-[#0060AA] border border-[#0060AA] px-6 py-2.5 rounded-full text-[12px] font-bold uppercase hover:bg-[#0060AA] hover:text-white transition-all">
              Request a Callback
            </button>
            <div className="flex rounded-[16px] overflow-hidden text-white font-bold uppercase shadow-lg">
              <div className="bg-[#299FB1] px-5 py-2.5 flex flex-col items-start border-r border-white/10">
                <span className="opacity-80 text-[10px]">Appointments</span>
                <span className="flex items-center gap-1.5 text-[15px]">
                  <PhoneCall size={16} /> 040 25552555
                </span>
              </div>
              <div className="bg-[#e6701c] px-5 py-2.5 flex flex-col items-start">
                <span className="opacity-80 text-[10px]">Emergency</span>
                <span className="flex items-center gap-1.5 text-[15px]">
                  <Ambulance size={16} /> 98490 22121
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- DESKTOP NAV SECTION (Alignment Fixed) --- */}
      <nav className="hidden lg:block bg-white border-b">
        <div className="max-w-[1800px] mx-auto px-6 flex items-center justify-between gap-4">
          
          <ul className="flex items-center">
            <li className="group relative">
              {/* pr-4 instead of px-4 aligns the 'C' exactly with the Logo edge */}
              <button className="flex items-center gap-1.5 py-4 pr-4 text-[14px] font-bold uppercase text-gray-700 hover:text-[#0060AA] transition-colors">
                Centre of Excellence <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="w-[880px] bg-white border shadow-2xl rounded-[20px] p-8 grid grid-cols-4 gap-4">
                  {centreOfExcellence.map((item) => <NavItemWithArrow key={item} label={item} />)}
                </div>
              </div>
            </li>
            
            <li className="px-5 py-4 text-[14px] font-bold uppercase text-gray-700 cursor-pointer hover:text-[#0060AA]">Knowledge Centre</li>
            <li className="px-5 py-4 text-[14px] font-bold uppercase text-gray-700 cursor-pointer hover:text-[#0060AA]">Cancer Journey</li>
            <li className="px-5 py-4 text-[14px] font-bold uppercase text-gray-700 cursor-pointer hover:text-[#0060AA]">Blogs</li>
            <li className="px-5 py-4 text-[14px] font-bold uppercase text-gray-700 cursor-pointer hover:text-[#0060AA]">About Us</li>
          </ul>

          {/* RIGHT SIDE UTILITIES: ml-auto pushes these to the far corner */}
          <div className="flex items-center gap-6 text-gray-400 ml-auto pl-6 border-l border-gray-100 h-10">
            <div className="relative group cursor-pointer">
              <ShoppingCart size={22} className="group-hover:text-[#0060AA] transition-colors" />
              <span className="absolute -top-1.5 -right-1.5 bg-[#E67E22] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
            </div>
            <Search size={22} className="hover:text-[#0060AA] cursor-pointer transition-colors" />
            <User size={22} className="hover:text-[#0060AA] cursor-pointer transition-colors" />
          </div>
        </div>
      </nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[135px] bg-white z-[60] overflow-y-auto px-6 py-6 animate-in slide-in-from-top duration-300">
          <MobileAccordion title="Centre of Excellence" items={centreOfExcellence} />
          <MobileAccordion title="Our Services" items={ourServices} />
          <MobileAccordion title="Cancer" items={cancerTypes} />
          
          <div className="space-y-4 py-6 border-b border-gray-50">
            <Link href="#" className="block text-sm font-bold uppercase text-gray-700">Knowledge Centre</Link>
            <Link href="#" className="block text-sm font-bold uppercase text-gray-700">Cancer Journey</Link>
            <Link href="#" className="block text-sm font-bold uppercase text-gray-700">Blogs</Link>
            <Link href="#" className="block text-sm font-bold uppercase text-gray-700">About Us</Link>
          </div>

          <div className="flex items-center justify-around py-10 text-gray-400">
            <Search size={24} />
            <ShoppingCart size={24} />
            <User size={24} />
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;