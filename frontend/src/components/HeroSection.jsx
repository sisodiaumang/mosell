// src/components/HeroSection.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DemoModal from './DemoModal';

const HeroSection = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center text-center min-h-screen px-4 bg-light-background dark:bg-dark-blue">
        <h1 className="text-4xl md:text-6xl font-bold text-dark-blue dark:text-light-background opacity-0 animate-fade-in-up [animation-delay:200ms]">
          Intelligent Automation, Unlocked
        </h1>
        <p className="text-lg md:text-xl text-gray-700 dark:text-light-blue-gray max-w-2xl mx-auto mt-4 opacity-0 animate-fade-in-up [animation-delay:400ms]">
          Leverage AI to deliver highly personalized experiences and drive business growth.
        </p>
        <div className="mt-8 flex justify-center gap-4 opacity-0 animate-fade-in-up [animation-delay:600ms]">
          <Link
            to="/services"
            className="px-6 py-3 rounded-md font-semibold text-white bg-medium-blue transition duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Get Started
          </Link>
          <button
            onClick={() => setIsDemoModalOpen(true)}
            className="px-6 py-3 rounded-md font-semibold text-dark-blue dark:text-light-blue-gray border-2 border-medium-blue dark:border-light-blue-gray transition duration-300 transform hover:scale-105"
          >
            Request a Demo
          </button>
        </div>
      </div>

      {/* Demo Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </>
  );
};

export default HeroSection;