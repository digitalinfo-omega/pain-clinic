"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Download, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    title: "Digital PET-CT: AI-Powered, Next-Generation Imaging",
    description: "Experience India's first true digital PET-CT with LYSO detector technology designed for unmatched precision in cancer and cardiac diagnostics.",
    features: [
      "AI-driven imaging ensures accurate detection, staging, and monitoring of cancer",
      "65% less radiation exposure than analog PET-CT",
      "Fast whole-body scans in just minutes with superior image clarity",
      "Detects even tiny lesions for early diagnosis",
      "Includes 320-slice CT for advanced cardiac imaging"
    ],
    image: "/machinery/pet ct Umi vISTA 1.png", 
  },
  {
    id: 2,
    title: "Robotic Surgery: Precision Beyond Human Hands",
    description: "Our state-of-the-art robotic system allows surgeons to perform complex procedures with more precision, flexibility and control.",
    features: [
      "Minimally invasive approach with smaller incisions",
      "Reduced blood loss and faster recovery times",
      "3D High-Definition vision for superior surgical accuracy",
      "Enhanced dexterity for complex oncological surgeries",
      "Lower risk of post-operative infections"
    ],
    image: "https://images.unsplash.com/photo-1579154235884-332c0276631a?q=80&w=800",
  },
  {
    id: 3,
    title: "Advanced MRI: High-Definition Diagnostic Clarity",
    description: "Advanced imaging protocols providing exceptional detail for neurological, musculoskeletal, and vascular diagnostics.",
    features: [
      "Quiet-scan technology for patient comfort",
      "High-field strength for superior image resolution",
      "Advanced neuro-imaging and functional MRI capabilities",
      "Whole-body imaging for comprehensive screening",
      "Faster scan times reducing patient anxiety"
    ],
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2ad49?q=80&w=800",
  },
  // Add 2-3 more slides here to reach 5 or 6...
];

const MachineSlider = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction < 0 ? 300 : -300, opacity: 0 }),
  };

  return (
    <section className="relative w-full min-h-[850px] bg-white overflow-hidden py-16">
      
      {/* --- FIXED BACKGROUND (Does not move) --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* The Light Teal Gradient Fill */}
        <div className="absolute top-[-20%] left-[-20%] w-[1000px] h-[1000px] rounded-full bg-gradient-to-br from-[#d4f1f4] via-[#f7fdfe] to-transparent opacity-60"></div>
        
        {/* The Thick Teal Arc Border */}
        <div className="absolute top-[-10%] left-[-15%] w-[850px] h-[850px] rounded-full border-[18px] border-[#24a1b0] pointer-events-none opacity-100"></div>
      </div>

      {/* --- STATIC HEADER --- */}
      <div className="relative z-10 text-center max-w-4xl mx-auto mb-12 px-6">
        <h2 className="text-[#24a1b0] text-3xl md:text-5xl font-bold mb-4">
          Modern Machines, Trusted Outcomes
        </h2>
        <p className="text-gray-500 text-lg leading-relaxed">
          Omega Hospitals features advanced medical technology, including high-precision imaging, robotic surgery 
          systems, and modern diagnostic tools, ensuring accurate treatment for every patient.
        </p>
      </div>

      {/* --- CONTENT SLIDER --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 h-full">
        
        {/* Navigation Arrows */}
        <button onClick={prevSlide} className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-[#e87824] text-white p-3 rounded-full hover:scale-110 transition-all shadow-lg active:scale-95">
          <ChevronLeft size={28} />
        </button>
        <button onClick={nextSlide} className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-[#e87824] text-white p-3 rounded-full hover:scale-110 transition-all shadow-lg active:scale-95">
          <ChevronRight size={28} />
        </button>

        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: "spring", stiffness: 200, damping: 25 }, opacity: { duration: 0.2 } }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* LEFT: Machine Image */}
            <div className="flex justify-center items-center">
              <div className="relative w-full max-w-[550px] aspect-square lg:aspect-auto lg:h-[450px]">
                <img 
                  src={SLIDES[index].image} 
                  alt="Machine" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            {/* RIGHT: Text Content */}
            <div className="flex flex-col">
              <h3 className="text-[#e87824] text-3xl lg:text-4xl font-bold leading-tight mb-6">
                {SLIDES[index].title}
              </h3>
              <p className="text-gray-700 font-medium mb-6 text-lg">
                {SLIDES[index].description}
              </p>
              <ul className="space-y-3 mb-10">
                {SLIDES[index].features.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="mt-2 w-2 h-2 bg-black rounded-full flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <button className="bg-[#e87824] text-white px-8 py-3.5 rounded-lg flex items-center gap-2 font-bold hover:shadow-lg transition-all active:scale-95">
                  Know More <ArrowUpRight size={20} />
                </button>
                <button className="bg-[#24a1b0] text-white px-8 py-3.5 rounded-lg flex items-center gap-2 font-bold hover:shadow-lg transition-all active:scale-95">
                  <Download size={20} /> Download PDF
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* DOTS */}
        <div className="flex justify-center gap-3 mt-12">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? 'w-10 bg-[#e87824]' : 'w-2.5 bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MachineSlider;