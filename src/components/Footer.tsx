import React from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

// --- DATA STRUCTURES (Easier to manage/update) ---
const FOOTER_LINKS = {
  oncology: [
    "Surgical Oncology",
    "Orthopaedic Oncology",
    "Radiation Oncology",
    "Neuro Oncology",
    "Nuclear Medicine & PET-CT",
    "PET MRI",
    "Robotic Radio Surgery",
    "Medical Oncology",
  ],
  specialties: [
    "Emergency & Trauma",
    "Cardiology",
    "Cardio Thoracic",
    "Neurology",
    "Neuro Surgery",
    "Orthopaedics & Joint",
    "Nephrology",
    "Urology",
    "Gastro",
    "Pulmonology",
    "Critical Care",
    "Dentistry",
    "ENT",
    "Dermatology",
  ],
  quickLinks: [
    "Technology",
    "Facilities",
    "Blogs",
    "News & Media",
    "Cafeteria",
    "Biomedical Waste",
    "Terms & Conditions",
    "Privacy Policy",
    "Insurance",
    "Corporate Empanelment",
    "In-Patients",
    "Out Patients",
    "Hospital Rooms",
    "Courses",
    "FAQs",
    "Gallery",
    "Testimonials",
  ],
  cancer: [
    "Breast Cancer",
    "Brain Cancer",
    "Cervix Cancer",
    "Ovarian Cancer",
    "Anal Cancer",
    "Liver Cancer",
    "Colon Cancer",
    "Stomach Cancer",
    "Skin Cancer",
    "Prostate Cancer",
    "Lung Cancer",
    "Brain Tumour",
    "Oral Cancer",
    "Pancreatic Cancer",
  ],
};

const Footer = () => {
  return (
    <footer
      className="relative w-full py-12 md:py-24 px-4 md:px-8 lg:px-16 font-sans overflow-hidden"
      style={{
        backgroundImage: "url('/footer-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* --- 1. CTA SECTION (Responsive Heading) --- */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-black mb-8 leading-[1.2] tracking-tighter">
          Ready to Take Control <br className="hidden md:block" /> of Your
          Health?
        </h2>
        <button className="bg-[#f27d33] text-white px-10 py-4 rounded-full font-bold text-sm md:text-base hover:bg-[#e06d2a] hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 shadow-md uppercase tracking-wider">
          Contact Us Today
        </button>
      </div>

      {/* --- 2. MAIN WHITE CARD (Professional Shadows & Corners) --- */}
      <div className="relative z-10 max-w-[1440px] mx-auto bg-white rounded-[40px] md:rounded-[60px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-gray-100/50 p-6 md:p-12 lg:p-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Col 1: Identity & Contact (Wider focus) */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-8">
              <Image
                src="/images/OmegaHospitals-GN-Logo.png"
                alt="Omega Logo"
                width={180}
                height={60}
                className="object-contain"
              />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-sm">
              A leading multi-specialty healthcare provider, delivering advanced
              treatment with compassion, innovation, and patient-first care.
            </p>

            <h3 className="text-[#f27d33] font-black text-sm uppercase tracking-widest mb-8">
              Find Us Here
            </h3>
            <address className="not-italic space-y-6">
              {[
                {
                  icon: <Mail size={18} />,
                  text: "Mail: info@omegahospital.com",
                },
                { icon: <Phone size={18} />, text: "Phone: 9849022121" },
                {
                  icon: <MapPin size={18} />,
                  text: "Gachibowli, Hyderabad, Telangana 500032",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#e6f7f8] text-[#00abbd] flex items-center justify-center shrink-0 group-hover:bg-[#00abbd] group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-[14px] text-gray-600 font-medium pt-2 leading-snug group-hover:text-black transition-colors">
                    {item.text}
                  </span>
                </div>
              ))}
            </address>
          </div>

          {/* Dynamic Link Columns */}
          <FooterColumn
            title="Oncology Services"
            links={FOOTER_LINKS.oncology}
          />
          <FooterColumn title="Specialties" links={FOOTER_LINKS.specialties} />
          <FooterColumn title="Quick Links" links={FOOTER_LINKS.quickLinks} />
          <FooterColumn title="Cancer" links={FOOTER_LINKS.cancer} />
        </div>

        {/* --- 3. PRO LOGO & BADGE AREA (Integrated Bottom) --- */}
        <div className="mt-16 pt-12 border-t border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="relative w-32 md:w-40  transition-all duration-500">
              <Image
                src="/nabh-logo.png"
                alt="NABH"
                width={160}
                height={80}
                className="object-contain"
              />
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-100" />
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:scale-105 transition-transform">
              <Image
                src="/images/playstore.jpg"
                alt="Google Play"
                width={140}
                height={42}
                className="rounded-lg shadow-md"
              />
            </a>
            <a href="#" className="hover:scale-105 transition-transform">
              <Image
                src="/images/appstore.jpg"
                alt="App Store"
                width={140}
                height={42}
                className="rounded-lg shadow-md"
              />
            </a>
          </div>
        </div>

        {/* --- 4. DIVIDER & COPYRIGHT --- */}
        <div className="mt-12 text-center border-t border-[#ececec] pt-8">
          <p className="text-[12px] text-gray-400 font-regular uppercase tracking-[0.2em]">
            © 2025 Omega Hospitals. A Morgan Stanley Enterprise. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- SUB-COMPONENT: REUSABLE COLUMN ---
const FooterColumn = ({ title, links }: { title: string; links: string[] }) => (
  <div className="flex flex-col">
    <h3 className="text-[#f27d33] font-black text-lg uppercase tracking-widest mb-8">
      {title}
    </h3>
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link}>
          <a
            href="#"
            className="text-[14px] text-gray-600 font-medium hover:text-[#00abbd] hover:translate-x-2 hover:text-2xl transition-all flex items-center group"
          >
            {link}
            <ArrowUpRight
              size={24}
              className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default Footer;
