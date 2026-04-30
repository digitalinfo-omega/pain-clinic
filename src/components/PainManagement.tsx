import React from 'react';
import Image from 'next/image';
import { 
  Stethoscope, Scan, Syringe, Activity, 
  Brain, ShieldCheck, Users, GraduationCap 
} from 'lucide-react';

const PainManagement = () => {
  const philosophyCards = [
    { icon: <Stethoscope className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Detailed Pain Assessment & Diagnosis", desc: "Virtual and in-person consultations with thorough medical history review" },
    { icon: <Scan className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Advanced Imaging for Precision", desc: "On-site X-ray, CT scan, MRI, and fluoroscopy for accurate diagnosis" },
    { icon: <Syringe className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Minimally Invasive Interventional Procedures", desc: "Targeted treatments that provide relief without major surgery" },
    { icon: <Activity className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Evidence-Based Anesthesiology Techniques", desc: "Advanced nerve blocks, injections, and pain modulation" },
    { icon: <Brain className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Non-Opioid Pain Management Protocols", desc: "Safer alternatives to minimize dependency risks" },
    { icon: <ShieldCheck className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Multidisciplinary Collaboration", desc: "Seamless integration with orthopedics, neurology, oncology, physiotherapy, and rehabilitation" },
    { icon: <Users className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Patient Education & Empowerment", desc: "Understanding your condition for better long-term outcomes" },
    { icon: <GraduationCap className="w-6 h-6 lg:w-8 lg:h-8" />, title: "Personalized Treatment Plans", desc: "Every patient receives customized care based on their specific pain condition" }
  ];

  return (
    <section className="py-12 md:py-24 bg-white font-sans overflow-x-hidden">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4 md:space-y-6 mb-12 md:mb-20">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl 2xl:text-[56px] font-normal text-gray-800 leading-tight tracking-tight">
            Comprehensive <span className="text-[#289eb0] font-semibold">Pain Management</span> Solutions <br className="hidden lg:block" />
            That Restore Your <span className="text-[#289eb0] font-semibold">Quality of Life</span>
          </h2>
          <p className="max-w-5xl mx-auto text-gray-500 text-sm sm:text-base lg:text-lg 2xl:text-[20px] leading-relaxed">
            Chronic pain affects not just your body, but every aspect of your life. At Omega Hospitals Pain Clinic, we understand that pain is a complex condition requiring specialized, evidence-based care.
          </p>
        </div>

        {/* Double Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 mb-16 md:mb-28">
          <div className="relative h-[250px] sm:h-[400px] 2xl:h-[550px] w-full overflow-hidden rounded-2xl shadow-lg border border-[#EAF6F8]">
            <Image src="/painmanagement/left.jpg" alt="Anatomy" fill className="object-cover transition-transform duration-700 hover:scale-110" />
          </div>
          <div className="relative h-[250px] sm:h-[400px] 2xl:h-[550px] w-full overflow-hidden rounded-2xl shadow-lg border border-[#EAF6F8]">
            <Image src="/painmanagement/right.jpg" alt="Health" fill className="object-cover transition-transform duration-700 hover:scale-110" />
          </div>
        </div>

        {/* Philosophy Title */}
        <div className="text-center space-y-4 mb-12 md:mb-20">
          <h2 className="text-xl sm:text-[32px] lg:text-6xl 2xl:text-[48px] font-medium text-gray-800 tracking-tight">
            Our Integrated Pain Management <span className="text-[#289eb0] font-semibold">Philosophy</span>
          </h2>
          <p className="max-w-4xl mx-auto text-gray-500 text-sm sm:text-[24px] 2xl:text-[22px] leading-relaxed">
           At Omega Pain Clinic, we don't just treat symptoms—we identify and address the root cause of your pain.
          </p>
          <div className="w-16 md:w-24 h-1 md:h-1.5 bg-[#E87722] mx-auto mt-6 md:mt-8 rounded-full" />
        </div>

        {/* 8-Card Philosophy Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {philosophyCards.map((card, index) => (
            <div 
              key={index} 
              className="group animate-professional-loop relative p-[1px] rounded-2xl md:rounded-3xl transition-all duration-500 ease-out hover:scale-[1.03] hover:z-20"
            >
              {/* Card Container */}
              <div className="relative z-10 h-full w-full bg-white border border-[#EAF6F8] group-hover:border-transparent group-hover:bg-[#0060AA] p-6 md:p-10 rounded-[inherit] transition-all duration-500 ease-out shadow-sm group-hover:shadow-2xl flex flex-col items-start space-y-4 md:space-y-6">
                
                {/* Icon Circle */}
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#EAF6F8] group-hover:bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-500 ease-out">
                  <div className="text-[#289eb0] group-hover:text-white transition-transform duration-700 ease-out group-hover:scale-110">
                    {card.icon}
                  </div>
                </div>

                <div className="space-y-2 md:space-y-4">
                  <h3 className="text-base sm:text-lg 2xl:text-[22px] font-bold text-gray-800 group-hover:text-white leading-tight transition-colors duration-500">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm 2xl:text-[17px] text-gray-500 group-hover:text-white/85 leading-relaxed transition-colors duration-500">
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