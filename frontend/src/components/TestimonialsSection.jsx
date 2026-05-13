// src/components/TestimonialsSection.js
import React from 'react';

const TestimonialsSection = () => {
  return (
    <section className="py-20 px-4 bg-light-background dark:bg-dark-blue text-center">
      <h2 className="text-4xl font-bold text-dark-blue dark:text-light-background mb-4">What Our Clients Say</h2>
      <p className="text-lg text-dark-blue dark:text-light-blue-gray mb-12 max-w-2xl mx-auto">
        Hear directly from businesses who have transformed their customer experiences with our AI.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Testimonial 1 */}
        <div className="bg-light-blue-gray dark:bg-darker-blue p-8 rounded-lg shadow-sm text-left">
          <p className="text-dark-blue dark:text-light-background italic mb-4">
            "Implementing Mosell's recommendation engine was a game-changer for our e-commerce conversions. We saw a 20% uplift in personalized sales within the first month!"
          </p>
          <p className="font-semibold text-medium-blue dark:text-light-blue-gray">- Jane Doe, CEO of EcomVista</p>
        </div>

        {/* Testimonial 2 */}
        <div className="bg-light-blue-gray dark:bg-darker-blue p-8 rounded-lg shadow-sm text-left">
          <p className="text-dark-blue dark:text-light-background italic mb-4">
            "The level of customization and the real-time performance of their models are unparalleled. Our users now spend significantly more time engaging with our content."
          </p>
          <p className="font-semibold text-medium-blue dark:text-light-blue-gray">- John Smith, Head of Content at StreamHub</p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;