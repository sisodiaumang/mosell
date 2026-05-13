// src/components/CallToActionSection.js
import React from 'react';

const CallToActionSection = () => {
  return (
    <section className="py-20 px-4 bg-dark-blue text-white dark:bg-darker-blue dark:text-light-background text-center">
      <h2 className="text-4xl font-bold mb-4">Ready to Personalize Your Customer Journey?</h2>
      <p className="text-lg text-light-blue-gray max-w-2xl mx-auto mb-8">
        Connect with our experts today to see how our AI recommendation models can empower your business.
      </p>
      <button className="px-8 py-3 bg-medium-blue text-white font-semibold rounded-lg shadow-lg hover:bg-light-blue-gray-darker dark:hover:bg-medium-blue transition-colors duration-300">
        Schedule a Consultation
      </button>
    </section>
  );
};

export default CallToActionSection;