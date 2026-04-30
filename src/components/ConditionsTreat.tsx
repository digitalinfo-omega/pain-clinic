"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Zap, 
  Bone, 
  Flame, 
  BrainCircuit, 
  Dumbbell, 
  ChevronRight 
} from 'lucide-react';

const conditionsData = [
  {
    title: "Chronic Pain Conditions",
    icon: <Activity size={20} />,
    color: "bg-blue-50 text-[#0060AA]",
    accentColor: "#0060AA", // Blue
    items: [
      "Chronic lower back pain and lumbar spondylosis",
      "Cervical spondylosis and neck pain",
      "Chronic pelvic pain syndromes",
      "Endometriosis-related pain",
      "Fibromyalgia and widespread musculoskeletal pain",
      "Complex regional pain syndrome (CRPS)"
    ]
  },
  {
    title: "Interventional Pain Procedures",
    icon: <Zap size={20} />,
    color: "bg-orange-50 text-[#E87722]",
    accentColor: "#E87722", // Orange
    items: [
      "Epidural steroid injections (cervical, thoracic, lumbar)",
      "Facet joint injections and medial branch blocks",
      "Radiofrequency ablation (RFA) for nerve pain",
      "Trigger point injections for myofascial pain",
      "Sacroiliac joint injections",
      "Genicular nerve blocks for knee osteoarthritis"
    ]
  },
  {
    title: "Joint & Spine Pain Management",
    icon: <Bone size={20} />,
    color: "bg-cyan-50 text-[#289eb0]",
    accentColor: "#289eb0", // Cyan/Teal
    items: [
      "Knee osteoarthritis (non-surgical treatment)",
      "Shoulder pain and frozen shoulder",
      "Hip pain and avascular necrosis (AVN)",
      "Herniated disc and bulging disc pain",
      "Sciatica and radiculopathy",
      "Spinal stenosis & post-laminectomy syndrome"
    ]
  },
  {
    title: "Cancer & Post-Operative Pain",
    icon: <Flame size={20} />,
    color: "bg-red-50 text-[#EF4444]",
    accentColor: "#EF4444", // Red
    items: [
      "Cancer-related pain management",
      "Post-chemotherapy neuropathy",
      "Post-surgical pain control",
      "Palliative pain care"
    ]
  },
  {
    title: "Neuropathic Pain",
    icon: <BrainCircuit size={20} />,
    color: "bg-emerald-50 text-[#10B981]",
    accentColor: "#10B981", // Green
    items: [
      "Diabetic neuropathy",
      "Post-herpetic neuralgia (shingles pain)",
      "Trigeminal neuralgia",
      "Peripheral neuropathy"
    ]
  },
  {
    title: "Sports & Trauma-Related Pain",
    icon: <Dumbbell size={20} />,
    color: "bg-amber-50 text-[#F59E0B]",
    accentColor: "#F59E0B", // Amber/Yellow
    items: [
      "Sports injury rehabilitation",
      "Ligament sprains and muscle strains",
      "Post-traumatic pain syndromes",
      "Repetitive strain injuries"
    ]
  }
];

const ConditionsTreat = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const lineVariants = {
    initial: { height: 0 },
    hover: { height: "100%" } 
  };

  return (
    <section className="py-24 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[#289eb0] font-medium text-[13px] tracking-[0.3em] uppercase mb-4 block">
            Areas of Specialized Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-normal text-slate-800">
            Conditions We <span className="text-[#289eb0]">Treat</span>
          </h2>
          <div className="w-16 h-1 bg-[#E87722] mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {conditionsData.map((category, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover="hover"
              className="bg-white border border-gray-100 rounded-lg p-10 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* LEFT SIDE ACCENT LINE: Animates Top to Bottom in specific card color */}
              <motion.div 
                className="absolute left-0 top-0 w-[2px] z-20"
                style={{ backgroundColor: category.accentColor }}
                initial="initial"
                variants={lineVariants}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />

              <div className="flex items-center gap-4 mb-10">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-gray-800 font-bold text-lg tracking-tight">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-4">
                {category.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 group/item">
                    <ChevronRight size={14} className="text-gray-300 mt-1 transition-colors group-hover/item:text-[#289eb0]" />
                    <span className="text-gray-500 text-[14px] leading-relaxed transition-colors group-hover/item:text-gray-800">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ConditionsTreat;