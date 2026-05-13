// src/components/UseCasesSection.js
import React from 'react';

const UseCasesSection = () => {
  return (
    <section className="py-20 px-4 bg-light-blue-gray dark:bg-darker-blue text-center">
      <h2 className="text-4xl font-bold text-dark-blue dark:text-light-blue-gray mb-4">Transforming Industries with Personalized Experiences</h2>
      <p className="text-lg text-dark-blue dark:text-light-background mb-12 max-w-2xl mx-auto">
        Our intelligent recommendation models drive value across diverse sectors.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">

        {/* Use Case 1: E-commerce */}
        <div className="bg-white dark:bg-dark-blue p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="text-medium-blue dark:text-light-blue-gray text-4xl mb-3 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.023.83l3.25 9.75M21 12H7.5M5.25 9h15M3.75 21a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM20.25 21a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background">E-commerce</h3>
          <p className="text-gray-700 dark:text-light-blue-gray text-sm mt-1">Product recommendations, upsells, cross-sells.</p>
        </div>

        {/* Use Case 2: Media & Content */}
        <div className="bg-white dark:bg-dark-blue p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="text-medium-blue dark:text-light-blue-gray text-4xl mb-3 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background">Media & Content</h3>
          <p className="text-gray-700 dark:text-light-blue-gray text-sm mt-1">Personalized feeds, article suggestions, video playlists.</p>
        </div>

        {/* Use Case 3: Fintech */}
        <div className="bg-white dark:bg-dark-blue p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="text-medium-blue dark:text-light-blue-gray text-4xl mb-3 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background">Fintech</h3>
          <p className="text-gray-700 dark:text-light-blue-gray text-sm mt-1">Relevant product offers, financial advice, investment insights.</p>
        </div>

        {/* Use Case 4: Healthcare */}
        <div className="bg-white dark:bg-dark-blue p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="text-medium-blue dark:text-light-blue-gray text-4xl mb-3 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background">Healthcare</h3>
          <p className="text-gray-700 dark:text-light-blue-gray text-sm mt-1">Personalized health content, service recommendations.</p>
        </div>

      </div>
    </section>
  );
};

export default UseCasesSection;