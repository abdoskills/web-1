// components/layout/AboutSection.tsx

"use client";

import React from 'react';
import { motion, type Variants, type Transition } from 'framer-motion'; 

// [Transition constants remain the same]
const easingTransition: Transition = { 
  duration: 0.6, 
  ease: "easeOut" 
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: easingTransition, 
  }
};


const AboutSection = () => {
  return (
    // 1. اجعل هذا القسم 'relative' لاحتواء الخط المائل المطلق
    <div className="bg-[#F5EEDF] text-black min-h-screen py-24 px-4 sm:px-12 relative overflow-hidden"> 
      
      {/* 2. الخط المائل الذي يكمل التقسيم (DIVIDER EXTENSION) */}
      {/* نستخدم نفس الخصائص الهندسية (skew-x) ليطابق القسم العلوي */}
      <div 
        className="absolute top-0 right-0 h-full w-1/2 
                   border-l-2 border-black 
                   transform origin-top-left skew-x-[-15deg] 
                   pointer-events-none" // يضمن عدم اعتراضه للتفاعلات
      >
        {/* إذا كان الجانب الأيمن يجب أن يكون بلون مختلف، يمكنك إضافة طبقة هنا */}
        {/* <div className="absolute top-0 right-0 w-full h-full bg-white/50"></div> */}
      </div>
      
      {/* 3. محتوى القسم 'About' */}
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10" // z-10 لضمان ظهور المحتوى فوق الخط
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }} 
      >
        {/* LEFT COLUMN: The "About Us" Text Block */}
        <motion.div variants={fadeInUp}>
          <h2 className="text-5xl font-extrabold mb-6 font-playwrite">
            About Me: The Fullstack Alchemist
          </h2>
          <p className="text-xl leading-relaxed">
            I&apos;m a Next.js fullstack developer dedicated to turning complex problems into elegant, scalable code. I specialize in building **high-performance applications** from database architecture (PostgreSQL/MongoDB) to pixel-perfect, interactive frontends (React/TypeScript).
          </p>
        </motion.div>

        {/* RIGHT COLUMN: Placeholder Box */}
        <motion.div 
            className="w-full h-80 bg-[#C2B280] border-2 border-black" 
            variants={fadeInUp}
        >
            <div className="flex items-center justify-center h-full text-black/70 font-bold">
                [Resume Design Section Placeholder]
            </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutSection;