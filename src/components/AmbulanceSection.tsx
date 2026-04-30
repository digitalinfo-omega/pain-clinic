import React from 'react';
import { Bed, UserRound, ShieldPlus } from 'lucide-react';

const AmbulanceSection = () => {
  return (
    <section className="w-full bg-white overflow-hidden">
      
      {/* --- IMAGE AREA: Full Width --- */}
      <div className="w-full">
        <img 
          src="/van banner-image.png" 
          alt="Ambulance Banner"
          className="w-full h-auto object-contain"
        />
      </div>

    </section>
  );
};

export default AmbulanceSection;