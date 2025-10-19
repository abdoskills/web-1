"use client";

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import Header from '@/components/layout/Header'; // use project path alias to match ContactFooter
// ... Import the necessary components (e.g., icons, fonts, etc.)
import { Playwrite_AU_TAS } from 'next/font/google';
import ContactFooter from '@/components/layout/ContactFooter';

// تعريف الخطوط والأنماط الهندسية هنا أو استيرادها
const playwrite = Playwrite_AU_TAS({ weight: 'variable'});
// ... (Define animation constants like fadeInUp, etc.) ...

const fadeInUp: Variants = { /* ... */ }; // استخدم نفس تعريف fadeInUp من AboutSection

// بيانات وهمية للدورة
const courseData = {
    title: "كورس الباب الثاني كاملا - عام 3 ث",
    subtitle: "مقدمة عن التحليل الكيميائي",
    price: "270.00",
    modules: [
        { title: "الأسبوع الثالث - الشهر الثاني", items: ["المحاضرة الأولى", "واجب المحاضرة"] },
        { title: "الأسبوع الرابع - الشهر الثاني", items: ["المحاضرة الثانية", "ملخص المحاضرة"] },
        // ...
    ]
};

// ----------------------------------------------------
// A simple accordion item component for the course lessons
const ModuleItem = ({ module }: { module: { title: string, items: string[] } }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    
    // Animate the module item on scroll-in
    const moduleItemVariants: Variants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <motion.div variants={moduleItemVariants} className="border-2 border-black mb-4 overflow-hidden">
            <button 
                onClick={() => setIsOpen(!isOpen)} 
                className={`w-full text-right p-4 text-xl font-bold transition-colors ${
                    isOpen ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
                }`}
            >
                {module.title}
                <span className={`float-left transform transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`}>▼</span>
            </button>
            
            {/* Animated Content */}
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-4 bg-gray-50 border-t border-black"
                >
                    {module.items.map((item, index) => (
                        <p key={index} className="py-2 border-b last:border-b-0">{item}</p>
                    ))}
                </motion.div>
            )}
        </motion.div>
    );
};
// ----------------------------------------------------


const CoursePage = () => {
    
    // 1. Define CTA bar height to push content up
    const ctaBarHeight = 'h-24'; // ارتفاع شريط الاشتراك
    const ctaBarPadding = 'pb-24'; // يطابق ارتفاع الشريط

    return (
        <div className="min-h-screen bg-[#F5EEDF]">
            <Header />

            {/* -------------------- MAIN CONTENT AREA (Scrollable) -------------------- */}
            <div className={`pb-40 ${ctaBarPadding}`}> {/* pb-40 for fixed footer, ctaBarPadding for fixed CTA */}
                
                {/* --- 1. HERO/INTRO SECTION (Full-Screen Height) --- */}
                <div className="relative w-full h-screen bg-gray-200 border-b-2 border-black flex items-center justify-center">
                    
                    {/* Placeholder for the large image/video area */}
                    <div className="absolute top-0 left-0 w-full h-full bg-[#95A1AB]"> 
                        {/* استخدام لون التمييز الرمادي المزرق */}
                    </div>

                    <div className="relative z-10 p-12 text-center text-white">
                        <h1 className="text-6xl font-extrabold mb-4 font-sans border-b-4 border-white inline-block pb-2">
                            {courseData.title}
                        </h1>
                        <p className="text-2xl mt-2">{courseData.subtitle}</p>
                    </div>
                </div>

                {/* --- 2. COURSE MODULES SECTION --- */}
                <div className="max-w-6xl mx-auto py-20 px-4">
                    <h2 className="text-4xl font-extrabold mb-8 text-right border-b-4 border-black inline-block pb-1">
                        الدروس
                    </h2>
                    
                    <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="mt-6"
                    >
                        {courseData.modules.map((module, index) => (
                            <ModuleItem key={index} module={module} />
                        ))}
                    </motion.div>
                </div>
            </div> 
            {/* -------------------- END SCROLLABLE CONTENT -------------------- */}


            {/* -------------------- 3. FIXED CTA BAR (BOTTOM) -------------------- */}
            {/* يحل محل الشريط الجانبي التقليدي بـ شريط سفلي ثابت */}
            <div className={`fixed bottom-0 left-0 right-0 ${ctaBarHeight} bg-red-600 z-40 border-t-4 border-black flex items-center justify-center p-4`}>
                <div className="flex justify-between items-center w-full max-w-xl text-white font-bold">
                    <span className="text-3xl font-extrabold">{courseData.price} ج.م</span>
                    <button className="bg-white text-red-600 px-8 py-3 rounded-md text-xl border-2 border-red-600 hover:bg-gray-100 transition-colors">
                        إشترك الآن!
                    </button>
                </div>
            </div>

            {/* -------------------- FIXED FOOTER -------------------- */}
            {/* ContactFooter يظهر فوق شريط الـ CTA عند نهاية الصفحة */}
            <ContactFooter /> 
        </div>
    );
};

export default CoursePage;
