// src/pages/contact.js
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import React from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaLinkedin, FaTwitter, FaFacebook, FaDribbble } from 'react-icons/fa';

const Contact = () => {
  return (
    // Main page wrapper - centers the component and adds padding
    <>
    <Navbar />
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4 sm:p-6 lg:p-8 bg-light-background dark:bg-dark-blue">
      {/* The main white card container */}
      <div className="w-full max-w-5xl mx-auto bg-white dark:bg-darker-blue rounded-2xl shadow-2xl p-4 sm:p-8">
        {/* ✅ FIX: Changed to a flex layout to reorder elements on mobile */}
        <div className="flex flex-col md:flex-row gap-12">

          {/* ## Right Side: Contact Form (Appears FIRST on mobile) ## */}
          {/* ✅ FIX: `order-1` makes this first on mobile, `md:order-2` makes it second on desktop */}
          <div className="w-full md:w-1/2 order-1 md:order-2 md:bg-medium-blue/10 md:dark:bg-medium-blue/20 p-0 md:p-8 rounded-2xl">
            <h2 className="text-3xl font-bold text-dark-blue dark:text-light-background">Got ideas? We've got the skills. Let's team up.</h2>
            <p className="mt-3 text-gray-700 dark:text-light-blue-gray">Tell us more about yourself and what you've got in mind.</p>
            
            <form className="mt-8 space-y-8">
              {/* Floating Label Input: Your name */}
              <div className="relative">
                <input type="text" id="name" className="form-input-underline peer" placeholder=" " />
                <label htmlFor="name" className="absolute left-1 -top-3.5 text-gray-600 dark:text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-medium-blue">Your name</label>
              </div>

              {/* Floating Label Input: Email */}
              <div className="relative">
                <input type="email" id="email" className="form-input-underline peer" placeholder=" " />
                <label htmlFor="email" className="absolute left-1 -top-3.5 text-gray-600 dark:text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-medium-blue">you@company.com</label>
              </div>

              {/* Floating Label Input: Textarea */}
              <div className="relative">
                <textarea id="project" className="form-input-underline peer" placeholder=" " rows="2"></textarea>
                <label htmlFor="project" className="absolute left-1 -top-3.5 text-gray-600 dark:text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-medium-blue">Tell us a little about the project...</label>
              </div>
              
              {/* Checkboxes */}
              <div>
                <p className="font-semibold text-dark-blue dark:text-light-background mb-3">How can we help?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    {['Make Custom models', 'AI Training', 'AI Development', 'Strategy & consulting', 'User research', 'Other'].map(service => (
                        <label key={service} className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" className="h-4 w-4 rounded border-gray-400 text-medium-blue focus:ring-medium-blue" />
                            <span className="text-sm text-gray-700 dark:text-light-blue-gray">{service}</span>
                        </label>
                    ))}
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="w-full form-btn bg-dark-blue dark:bg-darker-blue border-dark-blue dark:border-darker-blue text-white hover:brightness-125">
                Let's get started!
              </button>
            </form>
          </div>
          
          {/* ## Left Side: Contact Info (Appears SECOND on mobile) ## */}
          {/* ✅ FIX: `order-2` makes this second on mobile, `md:order-1` makes it first on desktop */}
          <div className="w-full md:w-1/2 flex flex-col justify-between order-2 md:order-1">
            <div>
              <a href="#" className="font-bold text-xl text-dark-blue dark:text-light-background">
                Mosell
              </a>
              
              <div className="mt-8 space-y-6">
                {/* Chat to us */}
                <div className="flex items-start gap-4">
                  <FaEnvelope className="w-5 h-5 mt-1 text-medium-blue dark:text-light-blue-gray" />
                  <div>
                    <h3 className="font-semibold text-dark-blue dark:text-light-background">Chat to us</h3>
                    <p className="text-gray-600 dark:text-light-blue-gray text-sm">Our friendly team is here to help.</p>
                    <a href="mailto:contact@mosell.com" className="text-medium-blue font-medium hover:underline text-sm">contact@mosell.com</a>
                  </div>
                </div>

                {/* Visit us */}
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="w-5 h-5 mt-1 text-medium-blue dark:text-light-blue-gray" />
                  <div>
                    <h3 className="font-semibold text-dark-blue dark:text-light-background">Visit us</h3>
                    <p className="text-gray-600 dark:text-light-blue-gray text-sm">Come say hello at our office HQ.</p>
                    <p className="font-medium text-dark-blue dark:text-light-blue-gray text-sm">123 Innovation Drive, Tech City, 110011</p>
                  </div>
                </div>

                {/* Call us */}
                <div className="flex items-start gap-4">
                  <FaPhoneAlt className="w-5 h-5 mt-1 text-medium-blue dark:text-light-blue-gray" />
                  <div>
                    <h3 className="font-semibold text-dark-blue dark:text-light-background">Call us</h3>
                    <p className="text-gray-600 dark:text-light-blue-gray text-sm">Mon-Fri from 8am to 5pm.</p>
                    <a href="tel:+1234567890" className="text-medium-blue font-medium hover:underline text-sm">+1 (234) 567-890</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Icons at the bottom */}
            <div className="flex items-center gap-4 mt-8">
                <a href="#" className="social-icon"><FaFacebook /></a>
                <a href="#" className="social-icon"><FaTwitter /></a>
                <a href="#" className="social-icon"><FaLinkedin /></a>
                <a href="#" className="social-icon"><FaDribbble /></a>
            </div>
          </div>

        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Contact;