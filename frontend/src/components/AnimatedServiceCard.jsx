// src/components/AnimatedServiceCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const AnimatedServiceCard = ({ icon: Icon, name, description, link }) => {
  return (
    // The main container. 'group' is the key that enables all the hover animations.
    // `aspect-square` makes the card a perfect square, which is key to the design.
    <div className="relative group aspect-square">
      {/* 1. The "Shadow" Card behind */}
      {/* This div sits behind the main card and moves on hover to create the shadow effect. */}
      <div
        className="absolute inset-0 bg-medium-blue rounded-lg border-2 border-dark-blue dark:border-light-blue-gray
                   transition-transform duration-300 ease-in-out
                   group-hover:translate-x-2 group-hover:translate-y-2"
      ></div>

      {/* 2. The Main Content Card */}
      {/* This is the primary card. `overflow-hidden` is crucial as it hides the
         content that is positioned outside of its boundaries. */}
      <div
        className="relative w-full h-full p-6 bg-white dark:bg-darker-blue 
                   border-2 border-dark-blue dark:border-light-blue-gray rounded-lg overflow-hidden"
      >
        {/* 3. The "Front Face" - Visible by default */}
        {/* This content is centered and slides UP and OUT on hover. */}
        <div
          className="absolute inset-0 p-6 flex flex-col justify-center items-center text-center
                     transition-transform duration-500 ease-in-out
                     group-hover:-translate-y-full"
        >
          <Icon className="w-12 h-12 text-medium-blue mb-4" />
          <h2 className="text-2xl font-bold text-dark-blue dark:text-light-background">
            {name}
          </h2>
        </div>

        {/* 4. The "Back Face" - Slides in on hover */}
        {/* This content starts completely BELOW the card and slides UP into view on hover. */}
        <div
          className="absolute inset-0 p-6 flex flex-col justify-center
                     transform translate-y-full transition-transform duration-500 ease-in-out
                     group-hover:translate-y-0"
        >
          <div className="flex items-center gap-2">
            <FaArrowRight className="text-medium-blue" />
            <h3 className="text-xl font-bold text-dark-blue dark:text-light-background">{name}</h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-light-blue-gray my-4">
            {description}
          </p>
          <Link
            to={link}
            className="mt-2 self-start py-2 px-4 rounded-md text-sm font-semibold
                       bg-dark-blue text-white
                       dark:bg-light-blue-gray dark:text-dark-blue
                       hover:brightness-125 transition"
          >
            Let's Go
          </Link>
        </div>

        {/* 5. The "Learn More" Text - Slides in from the side */}
        {/* This text is rotated and starts completely OUTSIDE the card to the right. */}
        <span
          className="absolute top-4 right-0 px-2 py-1 text-xs font-bold uppercase
                     text-dark-blue/50 dark:text-light-blue-gray/50
                     transform -rotate-90 origin-top-right translate-x-full
                     transition-transform duration-500 ease-in-out
                     group-hover:translate-x-0"
        >
          Learn More
        </span>
      </div>
    </div>
  );
};

export default AnimatedServiceCard;