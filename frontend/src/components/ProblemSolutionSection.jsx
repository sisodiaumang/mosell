// src/components/ProblemSolutionSection.jsx
import React from "react";

const ProblemSolutionSection = () => {
  return (
    <section className="py-20 px-4 bg-light-blue-gray dark:bg-darker-blue text-center">
      <h2 className="text-4xl font-bold text-dark-blue dark:text-light-blue-gray mb-4">
        Unlock the Power of Personalization.
      </h2>
      <p className="text-lg text-dark-blue dark:text-light-background mb-12 max-w-2xl mx-auto">
        Many businesses struggle with generic customer experiences. Our
        AI-driven models help you cut through the noise.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {/* Card 1: Low Engagement */}
        <div className="bg-white dark:bg-dark-blue p-8 rounded-lg shadow-md transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
          <div className="text-medium-blue dark:text-light-blue-gray text-5xl mb-4 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" className="bi bi-graph-down-arrow" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M0 0h1v15h15v1H0zm10 11.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 0-1 0v2.6l-3.613-4.417a.5.5 0 0 0-.74-.037L7.06 8.233 3.404 3.206a.5.5 0 0 0-.808.588l4 5.5a.5.5 0 0 0 .758.06l2.609-2.61L13.445 11H10.5a.5.5 0 0 0-.5.5"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background mb-2">
            Low Engagement
          </h3>
          <p className="text-gray-700 dark:text-light-blue-gray">
            Generic content fails to capture interest, resulting in missed
            opportunities and reduced interaction.
          </p>
        </div>

        {/* Card 2: Poor Conversion */}
        <div className="bg-white dark:bg-dark-blue p-8 rounded-lg shadow-md transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
          <div className="text-medium-blue dark:text-light-blue-gray text-5xl mb-4 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" height="36" width="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v18h18" />
              <path d="M18.7 14.3a4.5 4.5 0 0 0-6.4-6.4l-3.3 3.3-1.3-1.3a2.3 2.3 0 0 0-3.2 0 2.3 2.3 0 0 0 0 3.2l3.2 3.2a2.3 2.3 0 0 0 3.2 0l1.3-1.3 3.3 3.3a4.5 4.5 0 0 0 6.4-6.4Z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background mb-2">
            Poor Conversion
          </h3>
          <p className="text-gray-700 dark:text-light-blue-gray">
            Irrelevant product suggestions mean fewer purchases and abandoned
            carts, hurting your bottom line.
          </p>
        </div>

        {/* Card 3: Customer Churn */}
        <div className="bg-white dark:bg-dark-blue p-8 rounded-lg shadow-md transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
          <div className="text-medium-blue dark:text-light-blue-gray text-5xl mb-4 flex justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-12 h-12"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.2-.45.424-.757.641M9 10.5h3.75M9 13.5h3.75M12 18a.75.75 0 110-1.5.75.75 0 010 1.5zm-3.75-8.25V9.75M17.25 10.5V9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background mb-2">
            Customer Churn
          </h3>
          <p className="text-gray-700 dark:text-light-blue-gray">
            Without personalized experiences, customers are more likely to look
            elsewhere for their needs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;