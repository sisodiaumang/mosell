// src/pages/about.js
import React from 'react';
import { motion } from 'framer-motion';
// Example icons (replace with relevant ones if needed)
import { FaBullseye, FaUsers, FaHeart, FaUserCircle } from 'react-icons/fa';
import Footer from '../components/footer';
import Navbar from '../components/navbar';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

// Placeholder data for team members
const teamMembers = [
  { name: 'Umang Sisodia', role: 'Founder & Web Engineer', image: null }, 
  { name: 'Ashish Soni', role: 'Founder & AI Engineer', image: null },
];

const About = () => {
  return (
    <>
    <Navbar/>
    <div className="w-full py-16 px-4 bg-light-background dark:bg-dark-blue overflow-hidden">
      <motion.div
        className="max-w-5xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* ## Page Header ## */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue dark:text-light-background">
            About Mosell
          </h1>
          <p className="text-lg text-gray-700 dark:text-light-blue-gray mt-4 max-w-3xl mx-auto">
            We are a passionate team dedicated to leveraging the power of Artificial Intelligence to drive innovation and create impactful solutions for businesses worldwide.
          </p>
        </motion.div>

        {/* ## Our Mission Section ## */}
        <motion.div
          className="flex flex-col md:flex-row items-center gap-12 mb-20"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="md:w-1/2 text-center md:text-left">
            <FaBullseye className="text-6xl text-medium-blue mx-auto md:mx-0 mb-4" />
            <h2 className="text-3xl font-bold text-dark-blue dark:text-light-background mb-4">Our Mission</h2>
            <p className="text-gray-600 dark:text-light-blue-gray">
              Our mission is to empower businesses with intelligent, data-driven insights and automated solutions. We strive to make cutting-edge AI accessible and practical, enabling our clients to achieve unprecedented growth and efficiency.
            </p>
          </div>
          <div className="md:w-1/2">
            {/* Replace with an actual image if you have one */}
            <div className="bg-light-blue-gray dark:bg-darker-blue rounded-lg aspect-video flex items-center justify-center">
              <span className="text-gray-400">[Placeholder Image/Illustration]</span>
            </div>
          </div>
        </motion.div>

        {/* ## Our Values Section ## */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-3xl font-bold text-dark-blue dark:text-light-background mb-10">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 bg-white dark:bg-darker-blue rounded-lg shadow-md">
              <FaHeart className="text-4xl text-medium-blue mb-3" />
              <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background mb-2">Innovation</h3>
              <p className="text-gray-600 dark:text-light-blue-gray text-sm">Constantly exploring new frontiers in AI to deliver the best solutions.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white dark:bg-darker-blue rounded-lg shadow-md">
              <FaUsers className="text-4xl text-medium-blue mb-3" />
              <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background mb-2">Collaboration</h3>
              <p className="text-gray-600 dark:text-light-blue-gray text-sm">Working closely with our clients to understand and meet their unique needs.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-white dark:bg-darker-blue rounded-lg shadow-md">
              <FaBullseye className="text-4xl text-medium-blue mb-3" /> {/* Example Icon */}
              <h3 className="text-xl font-semibold text-dark-blue dark:text-light-background mb-2">Integrity</h3>
              <p className="text-gray-600 dark:text-light-blue-gray text-sm">Building trust through transparency, reliability, and ethical practices.</p>
            </div>
          </div>
        </motion.div>

        {/* ## Meet the Team Section ## */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-dark-blue dark:text-light-background mb-10">Meet Our Team</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 justify-self-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex px-6 w-[fit-content] flex-col items-center">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full object-cover mb-3 shadow-md" />
                ) : (
                  <FaUserCircle className="w-24 h-24 text-light-blue-gray dark:text-darker-blue mb-3" />
                )}
                <h4 className="font-semibold text-dark-blue dark:text-light-background">{member.name}</h4>
                <p className="text-sm text-medium-blue dark:text-light-blue-gray">{member.role}</p>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
    <Footer />
    </>
  );
};

export default About;