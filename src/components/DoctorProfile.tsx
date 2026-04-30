"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BookOpen,
  ShieldCheck,
  Star,
  Heart,
  Users,
  Syringe,
  Calendar,
} from "lucide-react";

const features = [
  { icon: <BookOpen size={20} />, title: "Comprehensive Pain Expertise" },
  { icon: <ShieldCheck size={20} />, title: "Critical Care Excellence" },
  { icon: <Star size={20} />, title: "Evidence-Based Approach" },
  { icon: <Heart size={20} />, title: "Patient-Centered Philosophy" },
  { icon: <Users size={20} />, title: "Multidisciplinary Collaboration" },
  { icon: <Syringe size={20} />, title: "Minimally Invasive Focus" },
];

const DoctorProfile = () => {
  return (
    <section className="py-24 bg-white overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#289eb0] font-light text-sm tracking-[0.3em] uppercase mb-4 block">
            Meet Your Specialist
          </span>
          <h2 className="text-4xl md:text-5xl font-normal text-slate-800">
            Dr. Mahati <span className="text-[#289eb0]">Priyadarshini</span>
          </h2>
          <div className="w-16 h-1 bg-[#E87722] mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-stretch">
          {/* Left Column: Image with Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Decorative Teal Frame */}
            <div className="absolute -top-4 -left-4 w-1/2 h-1/2 border-t-2 border-l-2 border-[#289eb0]/20 -z-10" />

            <div className="relative rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="/profile/Dr. Mahati Priyadarshini.png" // Replace with your image path
                alt="Dr. Mahati Priyadarshini"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
              />

              {/* Teal Stats Bar */}
              <div className="bg-[#289eb0] text-white p-5 flex justify-around text-center items-center">
                <div className="px-2">
                  <p className="text-sm font-bold">12+</p>
                  <p className="text-[10px] opacity-90 uppercase tracking-tighter">
                    Years of Experience
                  </p>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div className="px-2">
                  <p className="text-sm font-bold">MBBS</p>
                  <p className="text-[10px] opacity-90 uppercase tracking-tighter">
                    Medical Degree
                  </p>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div className="px-2">
                  <p className="text-sm font-bold">MD</p>
                  <p className="text-[10px] opacity-90 uppercase tracking-tighter">
                    Anesthesiology
                  </p>
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div className="px-2">
                  <p className="text-sm font-bold">IDCCM</p>
                  <p className="text-[10px] opacity-90 uppercase tracking-tighter">
                    Critical Care
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Features */}
          <div className="w-full lg:w-1/2 space-y-8 flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h4 className="text-gray-400 text-sm font-medium mb-2 uppercase tracking-wide">
                Senior Consultant in Critical Care Medicine & Pain Medicine
              </h4>
              <h3 className="text-[#289eb0] text-lg font-bold tracking-wider mb-6">
                MBBS · MD (ANESTHESIOLOGY) · IDCCM · OMEGA HOSPITALS HYDERABAD
              </h3>

              <div className="text-gray-500 text-[15px] leading-relaxed space-y-4">
                <p>
                  Dr. Mahati Priyadarshini is a distinguished pain management
                  specialist with over{" "}
                  <span className="text-[#289eb0] font-bold">
                    12 years of expertise
                  </span>{" "}
                  in anesthesiology, critical care medicine, and interventional
                  pain management.
                </p>
                <p>
                  As a Senior Consultant at Omega Hospitals Gachibowli, she
                  brings a unique combination of advanced medical training and
                  compassionate patient care. Her dual specialization in
                  critical care and pain medicine enables her to safely treat
                  high-risk patients and complicated pain syndromes requiring
                  intensive medical oversight.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h5 className="text-[#289eb0] font-bold text-lg mb-6 tracking-tight">
                What Sets Dr. Mahati Apart
              </h5>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-4 p-4 border border-gray-100 rounded-sm shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="w-10 h-10 bg-[#EAF6F8] rounded-sm flex items-center justify-center text-[#289eb0]">
                      {item.icon}
                    </div>
                    <span className="text-slate-700 text-[13px] font-bold tracking-tight">
                      {item.title}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Button Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <button className="bg-[#E87722] hover:bg-[#d16a1e] text-white px-8 py-4 rounded-sm flex items-center gap-3 font-bold transition-all text-sm uppercase tracking-wider shadow-lg">
            <Calendar size={18} />
            Schedule Consultation with Dr. Mahati
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default DoctorProfile;
