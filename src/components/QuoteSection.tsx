import React from 'react';

const QuoteSection = () => {
  return (
    <section className="bg-[#f2fafa] py-20 px-6 md:px-12 lg:px-24 flex flex-col items-center text-center min-h-[400px] justify-center">
      <div className="max-w-6xl">
        {/* The Quote Text */}
        <p className="text-[#3ca3b3] italic text-lg md:text-xl lg:text-2xl leading-relaxed font-light mb-12">
          "Pain should never define or limit your life. My goal is not simply to reduce your pain scores, 
          but to help you reclaim your ability to work productively, enjoy your favorite activities, 
          sleep peacefully, and live fully. Every patient deserves personalized care that addresses 
          both the physical aspects of pain and the emotional, psychological, and social impact it creates. 
          I am committed to finding the right solution for you using the safest, most effective, 
          evidence-based treatments available."
        </p>

        {/* The Name and Decorative Line */}
        <div className="flex flex-col items-center">
          <h2 className="text-[#2b8a99] text-2xl md:text-3xl font-bold mb-2">
            Dr. Mahati Priyadarshini
          </h2>
          
          {/* Gradient Divider Line */}
          <div className="w-full max-w-md h-[2px] bg-gradient-to-r from-transparent via-[#2b8a99]/40 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;