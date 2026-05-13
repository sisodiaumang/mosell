// ServiceCard.jsx (Final Version - Sharp Corners & Jiggle)

import React from 'react';

const ServiceCard = ({ title, description, colorClass }) => {
  return (
    <div className="relative group cursor-pointer h-64">
      
      {/* Stacked cards with a very aggressive, springy "jiggle" */}
      <div className={`absolute inset-0 ${colorClass} border-2 border-black transform transition-transform 
                     duration-200 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] 
                     group-hover:translate-x-3.5 group-hover:translate-y-3.5`}></div>
      <div className={`absolute inset-0 ${colorClass} border-2 border-black transform transition-transform 
                     duration-200 delay-50 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] 
                     group-hover:translate-x-2 group-hover:translate-y-2`}></div>

      {/* Main Card Content */}
      <div className={`relative w-full h-full p-8 ${colorClass} border-2 border-black
                     transform transition-transform duration-200 delay-100
                     ease-[cubic-bezier(0.68,-0.6,0.32,1.6)]
                     group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 overflow-hidden`}>
        
        <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
          <p className="font-bold text-sm transform -rotate-45 translate-x-4 translate-y-2">MOSELL</p>
        </div>

        {/* === CONTENT SWAP LOGIC === */}

        {/* 1. Default Content */}
        <div className="absolute inset-8 transition-all duration-300 ease-in-out
                       opacity-100 group-hover:opacity-0 group-hover:-translate-y-4">
          <h3 className="text-3xl font-black">{title}</h3>
          <p className="text-base text-black mt-4">{description}</p>
        </div>

        {/* 2. Hover Content */}
        <div className="absolute inset-8 transition-all duration-300 ease-in-out
                       opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
          <h3 className="text-3xl font-black flex items-center gap-3">
            <span>→</span>
            <span>{title}</span>
          </h3>
          <p className="text-base text-black mt-4">{description}</p>
          <a 
            href="#" 
            className="absolute bottom-0 inline-block bg-white text-black font-bold py-2 px-6 border-2 border-black
                       hover:bg-black hover:text-white transition-colors"
          >
            LET'S GO
          </a>
        </div>
      </div>
    </div>
  );
};

// ServicePage.jsx (This component remains the same)

const ServicePage = () => {
  const services = [
    {
      title: 'DYNAMIC',
      description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem doloremque vitae minima.',
      colorClass: 'bg-[#6EE7B7]', // Green
    },
    {
      title: 'DATA DRIVEN',
      description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem doloremque vitae minima.',
      colorClass: 'bg-[#93C5FD]', // Blue
    },
    {
      title: 'DUTIFUL',
      description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem doloremque vitae minima.',
      colorClass: 'bg-[#F87171]', // Red
    },
    {
      title: 'DEMURE',
      description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem doloremque vitae minima.',
      colorClass: 'bg-[#FBBF24]', // Yellow
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Our AI Services</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We build intelligent, high-performance AI models designed to solve your most complex challenges. Hover over a card to learn more.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            colorClass={service.colorClass}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicePage;