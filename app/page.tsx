// app/page.tsx

"use client"; 

import React from 'react';
import { motion, type Transition, type Variants } from 'framer-motion';
import { Playwrite_AU_TAS } from 'next/font/google'; // <--- ADDED FONT IMPORT
import Header from '../components/layout/Header';
import PerspectiveGrid from '../components/Hero/PerspectiveGrid';
import AboutSection from '../components/layout/AboutSection';
import ProjectsSection from '@/components/Projects/ProjectsSections';
import ContactFooter from '@/components/layout/ContactFooter';


// -------------------- FONT DEFINITION --------------------

const playwrite = Playwrite_AU_TAS({
  weight: 'variable', 
});


// -------------------- ANIMATION CONSTANTS --------------------

// 1. Define the custom Spring transition object
const springTransition: Transition = { 
  type: "spring", 
  stiffness: 50, 
  damping: 15 
};

// 2. Define animation variants for main container (controls staggering)
const contentVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      delayChildren: 0.3,
      staggerChildren: 0.2
    }
  }
};

// 3. Define animation variants for left and right items
const leftItem: Variants = {
  hidden: { opacity: 0, x: -100 }, 
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: springTransition
  }
};

const rightItem: Variants = {
  hidden: { opacity: 0, x: 100 }, 
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: springTransition
  }
};

// 4. Define a simple fade-in for the divider
const dividerAnim: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { delay: 1, duration: 0.5 } }
};


// -------------------- HOMEPAGE COMPONENT --------------------

const HomePage = () => {

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* -------------------- TOP SECTION (First View) -------------------- */}
      <PerspectiveGrid>
        <motion.div 
          className="grid grid-cols-12 gap-6 h-full relative"
          variants={rightItem}
          initial="hidden"
          animate="visible"
        >
          
          {/* LEFT SIDE: Headline & Main Image (8/12 columns) */}
          <motion.div 
            className="col-span-12 md:col-span-8 flex flex-col justify-between"
            variants={leftItem}
          >
            
            {/* The main bold text (Using the custom font class) */}
            <h1 className={`text-7xl leading-tight text-black ${playwrite.className}`}>
              Dive Into The <br/> World Of Coding!!
            </h1>

            {/* The bottom-left image container (SQUARE THING 1) */}
            <motion.div 
              className="relative w-full h-1/2 bg-gray-400 border-2 border-black overflow-hidden"
              variants={leftItem}
            >
              {/* Content/Image */}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: Character Image & CTAs (4/12 columns) */}
          <motion.div 
            className="col-span-12 md:col-span-4 flex flex-col items-center justify-between"
            variants={rightItem}
          >
            
            {/* Top-right character image container (SQUARE THING 2) */}
            <motion.div 
              className="w-full h-2/3 bg-gray-400 border-2 border-black relative"
              variants={rightItem}
            >
              {/* Content/Image/GenerateButton */}
            </motion.div>

            {/* Placeholder for additional right-side elements */}
            <div className="w-full h-1/3 flex justify-center items-center">
              {/* Any additional right-side elements */}
            </div>
            
          </motion.div>
          
          {/* Place CTABox absolutely (SQUARE THING 3) - NOW RESTORED */}
          <motion.div 
            className="absolute bottom-4 right-4"
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.8, duration: 0.5 }}
          > 
          </motion.div>

        </motion.div>
      </PerspectiveGrid>
      
      {/* -------------------- HORIZONTAL DIVIDER LINE -------------------- */}
      <motion.div 
          className="w-full h-1 bg-black border-y-2 border-black" 
          variants={dividerAnim}
          initial="hidden"
          animate="visible"
      />
      
      {/* -------------------- DARK ABOUT SECTION (Scroll Triggered) -------------------- */}
      <AboutSection />
      <motion.div 
          className="w-full h-2 bg-black border-y border-black" 
          /* ... (animation props) ... */
      />
      
      {/* -------------------- PROJECTS SECTION -------------------- */}
      <ProjectsSection />
      <motion.div 
          className="w-full h-2 bg-black border-y border-black" 
          variants={dividerAnim}
          initial="hidden"
          animate="visible"
      />
      
      {/* -------------------- CONTACT FOOTER SECTION -------------------- */}
      <ContactFooter />
    </div>
  );
};

export default HomePage;