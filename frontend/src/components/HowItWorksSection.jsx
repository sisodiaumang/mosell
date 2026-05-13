// src/components/HowItWorksSection.js
import React from "react";

const HowItWorksSection = () => {
  return (
    <section className="py-20 px-4 bg-white dark:bg-dark-blue text-center">
      {" "}
      {/* White -> Dark Blue */}
      <h2 className="text-4xl font-bold text-dark-blue dark:text-light-blue-gray mb-4">
        How Our AI Models Works
      </h2>
      <p className="text-lg text-dark-blue dark:text-light-background mb-12 max-w-2xl mx-auto">
        From data to actionable insights, we make personalization seamless.
      </p>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-6xl mx-auto">
        {/* Step 1: Data Ingestion */}
        <div className="flex flex-col items-center p-6 rounded-lg transition-transform duration-300 hover:scale-105">
          <div className="bg-light-blue-gray dark:bg-medium-blue p-4 rounded-full mb-4">
            {" "}
            {/* Light Blue-Gray -> Medium Blue */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-10 h-10 text-medium-blue dark:text-light-background"
            >
              {" "}
              {/* Medium Blue -> Off-white */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-blue-gray mb-2">
            1. Data Ingestion
          </h3>
          <p className="text-gray-700 dark:text-light-background max-w-xs">
            Securely integrate your customer data from various sources and
            platforms.
          </p>
        </div>

        {/* Arrow (Desktop) */}
        <div className="hidden md:block text-dark-blue dark:text-light-blue-gray text-4xl mb-8">
          &rarr;
        </div>
        {/* Arrow (Mobile) */}
        <div className="md:hidden text-dark-blue dark:text-light-blue-gray text-4xl rotate-270 my-4">
          &darr;
        </div>

        {/* Step 2: Model Training */}
        <div className="flex flex-col items-center p-6 rounded-lg transition-transform duration-300 hover:scale-105">
          <div className="bg-light-blue-gray dark:bg-medium-blue p-4 rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
              className="w-10 h-10 text-medium-blue dark:text-light-background"
            >
              <path d="M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-blue-gray mb-2">
            2. Model Training
          </h3>
          <p className="text-gray-700 dark:text-light-background max-w-xs">
            Our powerful AI algorithms learn user preferences and behavioral
            patterns.
          </p>
        </div>

        {/* Arrow (Desktop) */}
        <div className="hidden md:block text-dark-blue dark:text-light-blue-gray text-4xl mb-8">
          &rarr;
        </div>
        {/* Arrow (Mobile) */}
        <div className="md:hidden text-dark-blue dark:text-light-blue-gray text-4xl rotate-270 my-4">
          &darr;
        </div>

        {/* Step 3: Real-time Recommendations */}
        <div className="flex flex-col items-center p-6 rounded-lg transition-transform duration-300 hover:scale-105">
          <div className="bg-light-blue-gray dark:bg-medium-blue p-4 rounded-full mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              width="36"
              height="36"
              className="text-medium-blue dark:text-light-background"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 13.5l10.5-11.25L12 10.5h8.25L10.5 23.25 12 13.5H3.75z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-blue-gray mb-2">
            3. Real-time Recommendations
          </h3>
          <p className="text-gray-700 dark:text-light-background max-w-xs">
            Deliver instant, hyper-relevant suggestions at every customer
            touchpoint.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
