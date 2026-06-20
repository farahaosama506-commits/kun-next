'use client';

import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="relative bg-white rounded-3xl p-10 lg:p-14 shadow-2xl border border-primary-100 overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute top-0 left-0 w-40 h-40 bg-primary-50 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary-50 rounded-full translate-x-1/2 translate-y-1/2" />
          
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-medium mb-6">
              <motion.span 
                className="w-2 h-2 bg-primary-500 rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              هل أنت مستعد للبدء؟
            </div>
            
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold text-slate-900 mb-6">
              حوّل الفكرة إلى مشروع
              <br />
              <span className="text-primary-500">واضح وقابل للعرض</span>
            </h2>
            
            <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              لا تدع فكرتك تبقى حبيسة عقلك. تواصل معنا اليوم ودعنا نساعدك في تحويلها
              إلى واقع ملموس ومنتج احترافي جاهز للإطلاق.
            </p>
            
            <motion.button 
              className="group inline-flex items-center gap-3 px-10 py-5 bg-primary-500 text-white rounded-2xl text-xl font-bold shadow-soft"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(20, 184, 166, 0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
              </motion.svg>
              تواصل معنا
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;