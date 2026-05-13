// src/pages/services.js
import React from 'react';
import { motion } from 'framer-motion';
import { FaCogs, FaChartLine, FaLanguage, FaShieldAlt } from 'react-icons/fa';
import AnimatedServiceCard from '../components/AnimatedServiceCard'; // ✅ Import the new component
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import ServicePage from '../components/ServicePage';

const aiModels = [
  {
    icon: FaCogs,
    name: 'Recommendation Engine',
    description: 'Boost engagement by providing hyper-personalized product and content recommendations to your users.',
    learnMoreLink: '/services/recommendation-engine',
  },
  {
    icon: FaCogs,
    name: 'Recommendation Engine',
    description: 'Boost engagement by providing hyper-personalized product and content recommendations to your users.',
    learnMoreLink: '/services/recommendation-engine',
  },
  {
    icon: FaCogs,
    name: 'Recommendation Engine',
    description: 'Boost engagement by providing hyper-personalized product and content recommendations to your users.',
    learnMoreLink: '/services/recommendation-engine',
  },
  {
    icon: FaCogs,
    name: 'Recommendation Engine',
    description: 'Boost engagement by providing hyper-personalized product and content recommendations to your users.',
    learnMoreLink: '/services/recommendation-engine',
  },
  {
    icon: FaCogs,
    name: 'Recommendation Engine',
    description: 'Boost engagement by providing hyper-personalized product and content recommendations to your users.',
    learnMoreLink: '/services/recommendation-engine',
  },
  {
    icon: FaCogs,
    name: 'Recommendation Engine',
    description: 'Boost engagement by providing hyper-personalized product and content recommendations to your users.',
    learnMoreLink: '/services/recommendation-engine',
  },
  {
    icon: FaChartLine,
    name: 'Predictive Analytics',
    description: 'Forecast future trends and customer behavior by leveraging historical data and machine learning models.',
    learnMoreLink: '/services/predictive-analytics',
  },
  {
    icon: FaLanguage,
    name: 'Sentiment Analysis',
    description: 'Analyze customer feedback and social media to understand public opinion and brand perception automatically.',
    learnMoreLink: '/services/sentiment-analysis',
  },
  {
    icon: FaShieldAlt,
    name: 'Fraud Detection',
    description: 'Protect your business from fraudulent transactions with our AI-powered anomaly detection system.',
    learnMoreLink: '/services/fraud-detection',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Services = () => {
  return (
    <>
    <Navbar />
    
    <div className="w-full py-16 px-4 bg-light-background dark:bg-dark-blue">
      <div className="max-w-7xl mx-auto">
        
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue dark:text-light-background">
            Our Suite of AI Models
          </h1>
          <p className="text-lg text-gray-700 dark:text-light-blue-gray mt-4 max-w-3xl mx-auto">
            Explore our collection of models designed to solve your most complex business challenges.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {aiModels.map((model, index) => (
            <motion.div key={index} variants={itemVariants}>
              {/* ✅ Use the new AnimatedServiceCard and pass props to it */}
              <AnimatedServiceCard
                icon={model.icon}
                name={model.name}
                description={model.description}
                link={model.learnMoreLink}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
    <Footer />
    </>
  );
};

export default Services;