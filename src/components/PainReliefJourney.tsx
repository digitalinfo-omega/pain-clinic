"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Clock, CreditCard, Video, Building2 } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Initial Assessment",
    desc: "Start your pain management journey with a consultation from home or at our Gachibowli clinic.",
  },
  {
    id: 2,
    title: "Records Review",
    desc: "We assess your complete medical records, previous imaging reports, and treatment history for precise diagnosis.",
  },
  {
    id: 3,
    title: "Clinical Evaluation",
    desc: "Our specialist conducts thorough clinical evaluation through physical examination and detailed pain mapping.",
  },
  {
    id: 4,
    title: "Advanced Diagnostics",
    desc: "We utilize state-of-the-art imaging including X-rays, CT scans, and MRIs at our on-site diagnostic center for accurate diagnosis.",
  },
  {
    id: 5,
    title: "Pain Source Identification",
    desc: "Our team pinpoints the exact source of pain and identifies key trigger points for targeted treatment.",
  },
  {
    id: 6,
    title: "Treatment Planning",
    desc: "Receive clear guidance on recommended treatment options, expected outcomes, procedure timelines, and transparent cost estimates.",
  },
  {
    id: 7,
    title: "Treatment Implementation",
    desc: "We create and implement your tailored treatment plan, including necessary medications, interventional procedures, and supportive therapies.",
  },
  {
    id: 8,
    title: "Follow-Up & Monitoring",
    desc: "Regular follow-ups ensure optimal results and allow treatment adjustments as needed for lasting relief.",
  },
];

const features = [
  {
    icon: <Clock size={20} />,
    title: "Same-Day Appointment",
    desc: "Urgent pain cases evaluated within 24 hours",
  },
  {
    icon: <CreditCard size={20} />,
    title: "Cashless Treatment",
    desc: "All major insurance & TPAs accepted",
  },
  {
    icon: <Video size={20} />,
    title: "Video Consultations",
    desc: "Expert care from the comfort of your home",
  },
  {
    icon: <Building2 size={20} />,
    title: "Multi-Specialty Integration",
    desc: "Complete diagnostic and treatment support under one roof",
  },
];

const PainReliefJourney = () => {
  const [activeCard, setActiveCard] = useState(0);
  return (
    <section className="py-24 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#289eb0] font-semibold text-sm tracking-[0.2em] uppercase">
            Your Path to Recovery
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 mt-4">
            Your Journey to{" "}
            <span className="text-[#289eb0] font-medium">Pain Relief</span>
          </h2>
          <div className="w-12 h-1 bg-[#E87722] mx-auto mt-6" />
        </motion.div>

        {/* Main Content: Timeline and Card */}
        <div className="flex flex-col lg:flex-row gap-16 items-stretch mb-32">
          {/* Left: Animated Timeline */}
          <div className="w-full lg:w-1/2 relative">
            {/* Dashed Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-gray-200 hidden md:block" />

            <div className="space-y-12">
              {steps.map((step, index) => {
                const isEven = index % 2 !== 0;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`flex items-center w-full ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}
                  >
                    {/* Content Box */}
                    <div
                      className={`w-full md:w-[45%] ${isEven ? "md:text-right" : "md:text-left"}`}
                    >
                      <h3 className="font-bold text-slate-800 text-lg mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* Number Circle */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-[#289eb0] bg-white flex items-center justify-center z-10 hidden md:flex">
                      <span className="text-xs font-bold text-gray-400">
                        {step.id}
                      </span>
                    </div>

                    {/* Spacer for the other side */}
                    <div className="hidden md:block md:w-[45%]" />
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Why Non-Surgical Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="border border-gray-100 rounded-sm overflow-hidden shadow-sm h-full flex flex-col">
              <div className="bg-[#0060AA] p-10 text-white">
                <span className="text-[10px] tracking-widest font-bold uppercase opacity-80">
                  Why Non-Surgical?
                </span>
                <h3 className="text-3xl font-normal mt-3 leading-tight">
                  Surgery Isn't Always the Answer
                </h3>
                <p className="mt-6 text-sm opacity-90 leading-relaxed">
                  Our non-surgical interventional pain management techniques
                  offer effective relief with significantly lower risk. In our
                  experience,
                  <span className="font-bold ml-1 text-white">
                    70—80% of patients
                  </span>{" "}
                  achieve significant relief without surgery.
                </p>

                <div className="grid grid-cols-2 gap-y-4 mt-auto">
                  {[
                    "Minimal downtime and faster recovery",
                    "Lower risk of complications",
                    "Outpatient procedures (most done in 45—60 minutes)",
                    "No hospital admission required",
                    "Immediate return to daily activities",
                    "Cost-effective compared to surgery",
                    "Preservation of natural anatomy",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-[11px]">
                      <Check size={12} className="mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative flex-1 min-h-[300px]">
                <Image
                  src="/painrelief/painrelief.png" // Replace with your image path
                  alt="Doctor with medical blocks"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setActiveCard(index)}
              className={`border rounded-[20px] p-10 text-center transition-all cursor-pointer group ${
                activeCard === index
                  ? "border-[#0060AA] bg-[#0060AA] shadow-md"
                  : "border-gray-100 hover:shadow-md hover:bg-[#0060AA] hover:border-[#0060AA]"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform ${
                  activeCard === index
                    ? "bg-white text-[#0060AA]"
                    : "bg-[#EAF6F8] text-[#289eb0] group-hover:bg-white group-hover:text-[#0060AA]"
                }`}
              >
                {feature.icon}
              </div>
              <h4
                className={`font-bold mb-3 transition-colors ${
                  activeCard === index
                    ? "text-white"
                    : "text-slate-800 group-hover:text-white"
                }`}
              >
                {feature.title}
              </h4>
              <p
                className={`text-sm leading-relaxed transition-colors ${
                  activeCard === index
                    ? "text-gray-100"
                    : "text-gray-400 group-hover:text-gray-100"
                }`}
              >
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainReliefJourney;
