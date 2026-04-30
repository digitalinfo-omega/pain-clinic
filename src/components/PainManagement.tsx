import React from 'react';
import Image from 'next/image';
import { 
  Stethoscope, Scan, Syringe, Activity, 
  Brain, ShieldCheck, Users, GraduationCap 
} from 'lucide-react';

const PainManagement = () => {
  const philosophyCards = [
    { icon: <Stethoscope size={24} />, title: "Detailed Pain Assessment & Diagnosis", desc: "Virtual and in-person consultations with thorough medical history review" },
    { icon: <Scan size={24} />, title: "Advanced Imaging for Precision", desc: "On-site X-ray, CT scan, MRI, and fluoroscopy for accurate diagnosis" },
    { icon: <Syringe size={24} />, title: "Minimally Invasive Interventional Procedures", desc: "Targeted treatments that provide relief without major surgery" },
    { icon: <Activity size={24} />, title: "Evidence-Based Anesthesiology Techniques", desc: "Advanced nerve blocks, injections, and pain modulation" },
    { icon: <Brain size={24} />, title: "Non-Opioid Pain Management Protocols", desc: "Safer alternatives to minimize dependency risks" },
    { icon: <ShieldCheck size={24} />, title: "Multidisciplinary Collaboration", desc: "Seamless integration with orthopedics, neurology, oncology, physiotherapy, and rehabilitation" },
    { icon: <Users size={24} />, title: "Patient Education & Empowerment", desc: "Understanding your condition for better long-term outcomes" },
    { icon: <GraduationCap size={24} />, title: "Personalized Treatment Plans", desc: "Every patient receives customized care based on their specific pain condition" }
  ];

  return (
    <section className="py-20 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-normal text-gray-800 leading-tight">
            Comprehensive <span className="text-[#289eb0] font-semibold">Pain Management</span> Solutions <br />
            That Restore Your <span className="text-[#289eb0] font-semibold">Quality of Life</span>
          </h2>
          <p className="max-w-4xl mx-auto text-gray-500 text-sm md:text-base leading-relaxed">
            Chronic pain affects not just your body, but every aspect of your life. At Omega Hospitals Pain Clinic, we understand that pain is a complex condition requiring specialized, evidence-based care.
          </p>
        </div>

        {/* Double Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-24">
          <div className="relative h-[400px] w-full overflow-hidden rounded-xl border border-[#EAF6F8]">
            <Image src="/painmanagement/left.jpg" alt="Anatomy" fill className="object-cover" />
          </div>
          <div className="relative h-[400px] w-full overflow-hidden rounded-xl border border-[#EAF6F8]">
            <Image src="/painmanagement/right.jpg" alt="Health" fill className="object-cover" />
          </div>
        </div>

        {/* Philosophy Title */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-normal text-gray-800">
            Our Integrated Pain Management <span className="text-[#289eb0] font-semibold">Philosophy</span>
          </h2>
          <p className="max-w-4xl mx-auto text-gray-500 text-sm md:text-base leading-relaxed">
           At Omega Pain Clinic, we don't just treat symptoms we <br/> identify and address the root cause
of your pain.
          </p>
          <div className="w-12 h-1 bg-[#E87722] mx-auto mt-6" />
        </div>

        {/* 8-Card Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {philosophyCards.map((card, index) => (
            <div 
              key={index} 
              className="group animate-professional-loop relative p-[1px] rounded-2xl transition-all duration-500 ease-out hover:scale-105 hover:z-20"
            >
              {/* Card Container */}
              <div className="relative z-10 h-full w-full bg-white border border-[#EAF6F8] group-hover:border-transparent group-hover:bg-[#0060AA] p-8 rounded-2xl transition-all duration-500 ease-out shadow-sm group-hover:shadow-2xl flex flex-col items-start space-y-5">
                
                {/* Icon Circle */}
                <div className="w-14 h-14 bg-[#EAF6F8] group-hover:bg-white/10 rounded-xl flex items-center justify-center transition-all duration-500 ease-out">
                  <div className="text-[#289eb0] group-hover:text-white transition-transform duration-700 ease-out group-hover:scale-125">
                    {card.icon}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[16px] font-bold text-gray-800 group-hover:text-white leading-tight transition-colors duration-500">
                    {card.title}
                  </h3>
                  <p className="text-[13px] text-gray-400 group-hover:text-white/80 leading-relaxed transition-colors duration-500">
                    {card.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainManagement;