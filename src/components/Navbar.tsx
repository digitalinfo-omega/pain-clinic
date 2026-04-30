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
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// --- DATA: FULL CITIES LIST ---
const cities = [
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

// --- DATA: MEGA MENU CONTENT ---
const centreOfExcellence = [
  "Surgical Oncology",
  "Medical Oncology",
  "Radiation Oncology",
  "Hemato-Oncology and BMT",
  "Cardiology",
  "Cardiothoracic Surgery",
  "Critical Care",
  "Dental Services",
  "Dermatology",
  "ENT",
  "Emergency Medicine",
  "Gastroenterology",
  "General Medicine",
  "General Surgery including Laparoscopy",
  "Gynaecology",
  "Nephrology including Dialysis",
  "Neurology",
  "Neurosurgery",
  "Nuclear Medicine",
  "Orthopaedics",
  "Psychiatry",
  "Pulmonology",
  "Urology",
  "Vascular Surgery",
  "Breast Clinic",
  "Lipedema Clinic",
  "Spine Clinic",
  "Covid Center",
  "Plastic Surgery",
  "Surgical Gastroenterology",
  "Obesity Clinic",
];

const ourServices = [
  "Diagnostics & Imaging",
  "Laboratory Services",
  "Pharmacy 24/7",
  "Health Checkups",
  "Home Care Services",
  "Physiotherapy",
  "Blood Bank",
  "Ambulance Services",
  "International Patient Care",
  "Insurance & TPA",
];

const cancerTypes = [
  "Breast Cancer",
  "Lung Cancer",
  "Oral Cancer",
  "Cervical Cancer",
  "Prostate Cancer",
  "Stomach Cancer",
  "Blood Cancer",
  "Colorectal Cancer",
  "Ovarian Cancer",
  "Head & Neck Cancer",
  "Brain Tumor",
  "Kidney Cancer",
];

// --- REUSABLE DROPDOWN ITEM COMPONENT ---
const NavItemWithArrow = ({ label }: { label: string }) => (
  <Link
    href="#"
    className="group/item flex items-center justify-between py-2.5 px-3 text-[13px] font-medium text-gray-600 border-b border-orange-50/50 hover:bg-blue-50 hover:text-[#0060AA] transition-all duration-200 rounded-lg"
  >
    <span className="truncate pr-2">{label}</span>
    <div className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-300 bg-[#0060AA] p-1 rounded-full shadow-md">
      <ArrowRight size={12} className="text-white" />
    </div>
  </Link>
);

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm font-sans">
      {/* --- TOP BAR (Layout: Logo Left | Full Cities Middle | Contact Right) --- */}
      <div className="border-b px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* 1. LEFT: Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/images/OmegaHospitals-GN-Logo.png"
              alt="Omega Logo"
              width={160}
              height={50}
              className="w-36 md:w-44 h-auto"
            />
          </div>

          {/* 2. CENTER: Full Cities Dropdown */}
          <div className="flex-1 flex justify-center">
            <div className="relative group">
              <MapPin
                size={18}
                className="absolute left-3.5 top-3 text-[#0060AA] z-10"
              />
              <select
                className="bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-12 py-3 text-sm font-semibold outline-none text-gray-700 appearance-none min-w-[320px] focus:ring-2 focus:ring-blue-100 cursor-pointer transition-all"
                defaultValue="Omega Hospitals Gachibowli"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-4 top-4.5 text-gray-400 pointer-events-none"
              />
            </div>
          </div>

          {/* 3. RIGHT: Content */}
          <div className="hidden lg:flex flex-shrink-0 items-center gap-4">
            <button className="text-[#0060AA] border border-[#0060AA] px-6 py-2.5 rounded-full text-[12px] font-bold uppercase tracking-wider hover:bg-[#0060AA] hover:text-white transition-all shadow-sm">
              Request a Callback
            </button>
            <div className="flex rounded-[16px] overflow-hidden text-white font-bold uppercase shadow-lg shadow-gray-100">
              <div className="bg-[#299FB1] px-5 py-2.5 flex flex-col items-start border-r border-white/10">
                <span className="opacity-80 text-[10px] tracking-widest mb-0.5">
                  Appointments
                </span>
                <span className="flex items-center gap-1.5 text-[14px] leading-none">
                  <PhoneCall size={14} /> 040 25552555
                </span>
              </div>
              <div className="bg-[#e6701c] px-5 py-2.5 flex flex-col items-start">
                <span className="opacity-80 text-[10px] tracking-widest mb-0.5">
                  Emergency
                </span>
                <span className="flex items-center gap-1.5 text-[14px] leading-none">
                  <Ambulance size={14} /> 98490 22121
                </span>
              </div>
            </div>
          </div>

          <button
            className="lg:hidden p-2 text-gray-600 flex-shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* --- MAIN NAV SECTION --- */}
      <nav className="hidden lg:block bg-white border-b">
        <div className="mx-auto max-w-[1500px] px-6 flex items-center justify-between">
          <ul className="flex items-center">
            {/* CENTRE OF EXCELLENCE Dropdown (20px Radius) */}
            <li className="group relative">
              <button className="flex items-center gap-1.5 px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 hover:text-[#0060AA] transition-colors">
                Centre of Excellence
                <ChevronDown
                  size={14}
                  className="group-hover:rotate-180 transition-transform duration-300"
                />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="w-[880px] bg-white border border-gray-100 shadow-2xl rounded-[20px] p-8 grid grid-cols-4 gap-x-4 gap-y-1">
                  {centreOfExcellence.map((item) => (
                    <NavItemWithArrow key={item} label={item} />
                  ))}
                </div>
              </div>
            </li>

            {/* OUR SERVICES Dropdown (20px Radius) */}
            <li className="group relative">
              <button className="flex items-center gap-1.5 px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 hover:text-[#0060AA] transition-colors">
                Our Services
                <ChevronDown
                  size={14}
                  className="group-hover:rotate-180 transition-transform duration-300"
                />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="w-[520px] bg-white border border-gray-100 shadow-2xl rounded-[20px] p-6 grid grid-cols-2 gap-x-4 gap-y-1">
                  {ourServices.map((item) => (
                    <NavItemWithArrow key={item} label={item} />
                  ))}
                </div>
              </div>
            </li>

            <li className="px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 cursor-pointer hover:text-[#0060AA]">
              Knowledge Centre
            </li>
            <li className="px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 cursor-pointer hover:text-[#0060AA]">
              Cancer Journey
            </li>
            <li className="px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 cursor-pointer hover:text-[#0060AA]">
              Blogs
            </li>

            {/* CANCER Dropdown (20px Radius) */}
            <li className="group relative">
              <button className="flex items-center gap-1.5 px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 hover:text-[#0060AA] transition-colors">
                Cancer
                <ChevronDown
                  size={14}
                  className="group-hover:rotate-180 transition-transform duration-300"
                />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="w-[550px] bg-white border border-gray-100 shadow-2xl rounded-[20px] p-6 grid grid-cols-2 gap-x-4 gap-y-1">
                  {cancerTypes.map((item) => (
                    <NavItemWithArrow key={item} label={item} />
                  ))}
                </div>
              </div>
            </li>

            <li className="px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 cursor-pointer hover:text-[#0060AA]">
              About Us
            </li>
            <li className="px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 cursor-pointer hover:text-[#0060AA]">
              FAQs
            </li>
            <li className="px-4 py-4 text-[13px] font-bold uppercase tracking-tight text-gray-700 cursor-pointer hover:text-[#0060AA]">
              News and Media
            </li>
          </ul>

          <div className="flex items-center gap-5 text-gray-400">
            <ShoppingCart
              size={20}
              className="hover:text-[#0060AA] cursor-pointer"
            />
            <Search size={20} className="hover:text-[#0060AA] cursor-pointer" />
            <User size={20} className="hover:text-[#0060AA] cursor-pointer" />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
