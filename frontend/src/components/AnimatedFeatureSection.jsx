import React, { useState } from 'react';

// -----------------------------------------------------------------------------
// ICONS: Ensure these SVGs have `stroke="currentColor"` so they pick up text color.
// The `strokeWidth` should also be a string.
// -----------------------------------------------------------------------------
const UploadIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>;
const UptimeIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const RequestsIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const IntegrationsIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>;
const ToolingIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

// -----------------------------------------------------------------------------
// FEATURE DATA: Update this array with your feature details
// -----------------------------------------------------------------------------
const features = [
  { icon: UploadIcon, title: 'Faster uploads', description: 'Saepe deserunt ipsum rerum natus fugit ex minima voluptas ratione quaerat. Eat.' },
  { icon: UploadIcon, title: 'Faster uploads', description: 'Saepe deserunt ipsum rerum natus fugit ex minima voluptas ratione quaerat. Eat.' },
  { icon: UploadIcon, title: 'Faster uploads', description: 'Saepe deserunt ipsum rerum natus fugit ex minima voluptas ratione quaerat. Eat.' },
  { icon: UploadIcon, title: 'Faster uploads', description: 'Saepe deserunt ipsum rerum natus fugit ex minima voluptas ratione quaerat. Eat.' },
  { icon: UploadIcon, title: 'Faster uploads', description: 'Saepe deserunt ipsum rerum natus fugit ex minima voluptas ratione quaerat. Eat.' },
  { icon: UploadIcon, title: 'Faster uploads', description: 'Saepe deserunt ipsum rerum natus fugit ex minima voluptas ratione quaerat. Eat.' },
  { icon: UptimeIcon, title: '99.99% uptime', description: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint, vitae sed? Maxime!' },
  { icon: RequestsIcon, title: 'Unlimited requests', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo ab perspiciatis obcaecati.' },
  { icon: IntegrationsIcon, title: '500+ integrations', description: 'Accusamus unde ad cumque, nostrum deleniti autem explicabo nobis officia.' },
  { icon: ToolingIcon, title: 'Modern tooling', description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Minima, saepe quo!' },
];

// -----------------------------------------------------------------------------
// FEATURE CARD COMPONENT: Renders a single feature card
// -----------------------------------------------------------------------------
const FeatureCard = ({ icon: Icon, title, description, isActive }) => (
  <div
    className={`relative p-8 rounded-2xl transition-all duration-500 ease-in-out w-80 flex-shrink-0
      ${isActive
        ? 'bg-medium-blue text-white scale-105 shadow-2xl -translate-y-4' // Active card: Medium Blue background, white text
        : 'bg-light-background text-dark-blue dark:bg-dark-blue dark:text-light-blue-gray' // Inactive card: Light background -> Dark blue background
      }
    `}
  >
    
    <div className="space-y-4">
      {/* Icon color changes based on active state */}
      <Icon className={`w-10 h-10 ${isActive ? 'text-white' : 'text-medium-blue dark:text-light-blue-gray'}`} /> {/* Icons are white when active, Medium Blue -> Light Blue-Gray when inactive */}
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className={`text-base ${isActive ? 'text-light-blue-gray' : 'text-gray-700 dark:text-light-background'}`}> {/* Description text: Light Blue-Gray when active, a general gray -> Off-white when inactive */}
        {description}
      </p>
    </div>
  </div>
);

// -----------------------------------------------------------------------------
// MAIN COMPONENT: AnimatedFeatureSection
// -----------------------------------------------------------------------------
const AnimatedFeatureSection = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? features.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex === features.length - 1 ? 0 : prevIndex + 1));
  };

  // Each card is w-80 (20rem) and gap is gap-6 (1.5rem).
  // Total slide amount per index is 20rem + 1.5rem = 21.5rem.
  const slideAmount = 21.5;

  return (
    // Main section background Light Gray -> Dark Blue, main text Dark Blue -> Light Background
    <div className="bg-light-background text-dark-blue dark:bg-dark-blue dark:text-light-background py-16 sm:py-24 font-sans antialiased">
      <div className="max-w-7xl mx-auto">
        <div className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              We're good. <span className="text-medium-blue dark:text-light-blue-gray">Here's why.</span> {/* Accent color for "Here's why." */}
            </h2>
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                // Light Blue-Gray background, Dark Blue text, Medium Blue ring -> Medium Blue background, Off-white text, Medium Blue ring
                className="bg-light-blue-gray hover:bg-light-blue-gray-darker text-dark-blue dark:bg-medium-blue dark:text-light-background p-3 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-medium-blue"
                aria-label="Previous feature"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button
                onClick={handleNext}
                // Light Blue-Gray background, Dark Blue text, Medium Blue ring -> Medium Blue background, Off-white text, Medium Blue ring
                className="bg-light-blue-gray hover:bg-light-blue-gray-darker text-dark-blue dark:bg-medium-blue dark:text-light-background p-3 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-medium-blue"
                aria-label="Next feature"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-in-out"
            style={{
              // This calculation slides the carousel.
              // We add a fixed offset to roughly center the active card.
              transform: `translateX(calc(-${activeIndex * slideAmount}rem + 50% - ${slideAmount / 2}rem))`
            }}
          >
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                isActive={index === activeIndex}
                {...feature}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedFeatureSection;