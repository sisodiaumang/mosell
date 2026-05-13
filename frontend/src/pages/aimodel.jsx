// src/components/ModelDetailPage.jsx
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTable, FaCode, FaKey, FaCogs, FaChartBar, FaUserCheck, FaLightbulb } from 'react-icons/fa'; // Added more icons
import { getModelById } from '../data/modeldata'; // Ensure path is correct
import Navbar from '../components/navbar';
import Footer from '../components/footer'

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ModelDetailPage = () => {
  const { modelId } = useParams();
  const modelData = getModelById(modelId);

  // --- Error Handling ---
  if (!modelData) {
    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-160px)] p-10 text-center bg-light-background dark:bg-dark-blue">
            <div className="bg-white dark:bg-darker-blue p-8 rounded-lg shadow-lg">
                {/* Error content */}
            </div>
        </div>
    );
  }

  // --- Destructure data ---
  const {
    icon: IconComponent = FaCogs,
    title = "AI Model",
    subtitle = "Enhance your business with AI.",
    description = "No description available.",
    features = [],
    dataRequirements = [],
    apiResponseExample = "{\n  \"message\": \"No example provided.\"\n}",
    useCases = [],
    pricingLink = "/pricing"
  } = modelData;

  // Make sure apiResponseExample is a string
  const formattedApiResponse = typeof apiResponseExample === 'string'
    ? apiResponseExample
    : JSON.stringify(apiResponseExample, null, 2);


  return (
    <>
    <Navbar/>
    <div className="w-full bg-light-background dark:bg-dark-blue overflow-hidden text-foreground dark:text-foreground"> {/* Ensure base text color */}

      {/* ## 1. Hero Section ## */}
      <motion.div
        className="relative bg-gradient-to-r from-medium-blue to-dark-blue text-white py-28 px-4 text-center overflow-hidden" // Increased padding
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          {IconComponent && <IconComponent className="text-6xl mx-auto mb-6 text-light-blue-gray opacity-80" />}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">{title}</h1>
          <p className="text-lg md:text-xl text-light-blue-gray max-w-3xl mx-auto mt-5 leading-relaxed">
            {subtitle}
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-block px-8 py-3 rounded-lg font-semibold text-dark-blue bg-white transition duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Request a Demo
          </Link>
        </motion.div>
        {/* Subtle background pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 dark:opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)" /></svg>
        </div>
      </motion.div>

      {/* ## 2. What It Does Section ## */}
      <motion.section
        className="py-24 px-4 max-w-4xl mx-auto text-center"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={itemVariants}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-dark-blue dark:text-light-background mb-6">
          How {title} Works
        </h2>
        {/* Use text-lg for better readability */}
        <p className="text-lg text-gray-700 dark:text-light-blue-gray leading-relaxed">
          {description}
        </p>
      </motion.section>

      {/* ## 3. Key Features Section ## */}
      {features.length > 0 && (
        <motion.section
          className="py-20 px-4 bg-white dark:bg-darker-blue"
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={containerVariants}
        >
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-blue dark:text-light-background mb-16">
              Key Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
              {features.map((feature, index) => (
                <motion.div key={index} variants={itemVariants} className="flex flex-col items-center p-4">
                  {/* Ensure feature.icon is a valid component */}
                  {feature.icon && React.isValidElement(<feature.icon />) && <feature.icon className="text-5xl text-medium-blue mb-5" />}
                  <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background mb-3">{feature.name}</h3>
                  <p className="text-gray-600 dark:text-light-blue-gray text-base leading-relaxed">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* ## 4. Data Requirements Section ## */}
      {dataRequirements.length > 0 && (
          <motion.section
            className="py-20 px-4 bg-light-background dark:bg-dark-blue" // Match surrounding background
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={containerVariants}
          >
            <div className="max-w-4xl mx-auto text-center">
                <FaTable className="text-5xl text-medium-blue mx-auto mb-5" />
                <h2 className="text-3xl md:text-4xl font-bold text-dark-blue dark:text-light-background mb-6">
                    Data Requirements
                </h2>
                <p className="text-lg text-gray-700 dark:text-light-blue-gray mb-10">
                    To ensure optimal performance, the model typically requires data with the following structure:
                </p>
                <div className="text-left bg-white dark:bg-darker-blue p-6 rounded-lg shadow-md inline-block max-w-md"> {/* White/Darker BG */}
                    <ul className="list-disc list-inside space-y-3 text-dark-blue dark:text-light-blue-gray">
                        {dataRequirements.map((req, index) => (
                           <li key={index}><code className="font-mono bg-light-blue-gray dark:bg-dark-blue px-2 py-0.5 rounded text-sm">{req.name}</code>: <span className="text-sm">{req.description}</span></li>
                        ))}
                    </ul>
                     <p className="text-sm text-gray-500 dark:text-gray-400 mt-5">
                        Contact us to discuss specific data integration options.
                    </p>
                </div>
            </div>
        </motion.section>
      )}

      {/* ## 5. Example API Response Section ## */}
      <motion.section
        className="py-20 px-4 max-w-4xl mx-auto"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={itemVariants}
      >
        <div className="text-center mb-10">
            <FaCode className="text-5xl text-medium-blue mx-auto mb-5" />
            <h2 className="text-3xl md:text-4xl font-bold text-dark-blue dark:text-light-background">
                Example API Response
            </h2>
            <p className="text-lg text-gray-700 dark:text-light-blue-gray mt-4">
                Integrate easily with clear, structured JSON responses.
            </p>
        </div>
        <pre className="bg-gray-800 dark:bg-black text-green-400 p-6 rounded-lg shadow-lg overflow-x-auto text-sm font-mono">
            <code>
                {formattedApiResponse}
            </code>
        </pre>
      </motion.section>

      {/* ## 6. Use Cases Section ## */}
      {useCases.length > 0 && (
         <motion.section
            className="py-20 px-4 max-w-6xl mx-auto bg-white dark:bg-darker-blue rounded-lg shadow-lg" // Encapsulate in a card
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={containerVariants}
          >
           <div className="p-8"> {/* Add padding inside the card */}
            <h2 className="text-3xl md:text-4xl font-bold text-dark-blue dark:text-light-background text-center mb-12">
              Common Use Cases
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {useCases.map((useCase, index) => (
                    <motion.div key={index} variants={itemVariants} className="flex items-start gap-4 p-4 rounded-md bg-light-background dark:bg-dark-blue"> {/* Subtle inner card */}
                        {useCase.icon && React.isValidElement(<useCase.icon />) && <useCase.icon className="w-8 h-8 text-medium-blue mt-1 flex-shrink-0" />}
                        <div>
                            <h3 className="text-lg font-semibold text-dark-blue dark:text-light-background mb-1">{useCase.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-light-blue-gray">{useCase.text}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
           </div>
        </motion.section>
      )}

      {/* ## 7. Get Your API Key Section ## */}
      <motion.section
        className="py-20 px-4 bg-light-blue-gray dark:bg-darker-blue" // Contrasting background
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={itemVariants}
      >
        <div className="max-w-4xl mx-auto text-center">
            <FaKey className="text-5xl text-medium-blue mx-auto mb-5" />
            <h2 className="text-3xl md:text-4xl font-bold text-dark-blue dark:text-light-background mb-6">
                Get Started with {title}
            </h2>
            <p className="text-lg text-gray-700 dark:text-light-blue-gray mb-10"> {/* Increased size/margin */}
                Integrate powerful AI into your workflow today. Explore our plans and get your API key.
            </p>
            <Link
                // Dynamically create the link to the specific pricing page
                to={`/pricing/${modelId}`}
                className="inline-block px-8 py-3 bg-medium-blue text-white font-semibold rounded-lg shadow-lg hover:bg-opacity-90 transition-colors duration-300 transform hover:scale-105"
            >
                View Plans & Get API Key
            </Link>
        </div>
      </motion.section>

      {/* ## 8. Final Call to Action ## */}
       <motion.section
        className="py-20 px-4 bg-dark-blue text-center" // Use dark blue for final CTA
        initial={{ opacity: 0}} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Have Questions about {title}?
        </h2>
        <p className="text-lg text-light-blue-gray max-w-xl mx-auto mb-10"> {/* Increased size/margin */}
          Our team is ready to help you understand how this model can benefit your business.
        </p>
        <Link
          to="/contact"
          className="inline-block px-8 py-3 bg-white text-dark-blue font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105"
        >
          Contact Us
        </Link>
      </motion.section>

    </div>
    <Footer/>
    </>
  );
};

export default ModelDetailPage;