// src/components/ModelPricingPage.jsx
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaStar, FaInfoCircle } from 'react-icons/fa';
import { getPricingById } from '../data/pricingdata'; // Adjust path if needed
import Navbar from '../components/navbar';
import Footer from '../components/footer';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ModelPricingPage = () => {
  const { modelId } = useParams();
  const pricingData = getPricingById(modelId);

  // --- Error Handling ---
  if (!pricingData) {
    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-160px)] p-10 text-center bg-light-background dark:bg-dark-blue">
            <div className="bg-white dark:bg-darker-blue p-8 rounded-lg shadow-lg max-w-md"> {/* Added max-w-md */}
                <FaInfoCircle className="text-4xl text-red-500 mx-auto mb-4"/>
                <h1 className="text-2xl font-bold text-dark-blue dark:text-light-background mb-2">Pricing Not Found</h1>
                <p className="text-gray-600 dark:text-light-blue-gray mb-6">
                    Sorry, we couldn't find specific pricing details for the model ID: "{modelId}".
                </p>
                <Link to="/pricing" className="text-medium-blue hover:underline font-medium">View General Pricing</Link> {/* Added font-medium */}
                <span className="mx-2 text-gray-400">|</span>
                <Link to="/contact" className="text-medium-blue hover:underline font-medium">Contact Us</Link> {/* Added font-medium */}
            </div>
        </div>
    );
  }

  const {
    modelName = "AI Model",
    pageSubtitle = `Choose the plan that best suits your needs.`,
    tiers = []
  } = pricingData;

  return (
    // Main page container
    <>
    <Navbar/>
    <div className="w-full py-16 px-4 bg-light-background dark:bg-dark-blue overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto text-center"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* ## Header ## */}
        <motion.div variants={itemVariants} className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue dark:text-light-background">
            {modelName} - Pricing Plans
          </h1>
          <p className="text-lg text-gray-700 dark:text-light-blue-gray mt-4 max-w-3xl mx-auto">
            {pageSubtitle}
          </p>
        </motion.div>

        {/* ## Pricing Tiers ## */}
        {tiers.length > 0 ? (
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
          >
            {tiers.map((tier, index) => (
              // Pricing Card
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex flex-col rounded-lg overflow-hidden shadow-lg border relative transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 overflow-visible
                            ${tier.isPopular ? 'border-2 border-medium-blue' : 'border border-gray-200 dark:border-gray-700'}
                            bg-white dark:bg-darker-blue`} // Moved background here
              >
                {/* Popular Badge */}
                {tier.isPopular && (
                  <div className="absolute top-0 right-4 -mt-3 bg-medium-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase flex items-center gap-1 shadow-md z-10">
                      <FaStar className="w-3 h-3"/> Popular
                  </div>
                )}
                
                {/* Card Content Area */}
                <div className="p-8 flex flex-col flex-grow ">
                    {/* Tier Name & Description */}
                    <h2 className="text-2xl font-semibold text-dark-blue dark:text-light-background mb-2">{tier.name}</h2>
                    <p className="text-gray-600 dark:text-light-blue-gray mb-6 text-sm">{tier.description}</p>
                    
                    {/* Price & Limits */}
                    <div className="my-4 over"> {/* Added spacing */}
                        <p className="text-4xl font-bold text-dark-blue dark:text-light-background mb-1">
                          {tier.price}
                          {tier.price !== 'Custom' && <span className="text-lg font-normal text-gray-500 dark:text-gray-400">/month</span>}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{tier.limits}</p>
                    </div>
                    
                    {/* Divider */}
                    <hr className="border-gray-200 dark:border-gray-700 my-6"/>

                    {/* Features List */}
                    <ul className="space-y-3 text-left text-sm text-gray-700 dark:text-light-blue-gray flex-grow mb-8">
                      {tier.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-3"> {/* Increased gap */}
                          <FaCheckCircle className="text-green-500 flex-shrink-0 w-4 h-4" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Call to Action Button */}
                    <Link
                      to={tier.ctaLink || '/signup'}
                      className={`mt-auto block w-full text-center py-3 px-4 rounded-md font-semibold transition-colors duration-300 transform hover:scale-[1.02] active:scale-95
                                  ${tier.isPopular
                                    ? 'bg-medium-blue text-white hover:bg-opacity-90 shadow-lg' // Style for popular plan button
                                    : 'bg-light-blue-gray text-dark-blue hover:bg-medium-blue hover:text-white dark:bg-dark-blue dark:text-light-blue-gray dark:hover:bg-light-blue-gray dark:hover:text-dark-blue' // Style for standard plan button
                                  }`}
                    >
                      {tier.ctaText || 'Get Started'}
                    </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          // Fallback message
          <motion.div variants={itemVariants} className="text-center p-8 bg-white dark:bg-darker-blue rounded-lg shadow">
              <FaInfoCircle className="text-4xl text-medium-blue mx-auto mb-4"/>
              <p className="text-gray-700 dark:text-light-blue-gray">Detailed pricing information for the {modelName} is coming soon.</p>
              <Link to="/contact" className="text-medium-blue hover:underline mt-4 inline-block font-medium">Contact us for details</Link>
          </motion.div>
        )}

        {/* Footer Note */}
        <motion.p className="text-sm text-gray-500 dark:text-gray-400 mt-16" variants={itemVariants}>
          All plans include secure API key generation upon signup. Need a custom solution? <Link to="/contact" className="text-medium-blue hover:underline font-medium">Contact us</Link>.
        </motion.p>

      </motion.div>
    </div>
    <Footer/>
    </>
  );
};

export default ModelPricingPage;