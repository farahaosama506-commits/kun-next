'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 gradient-bg -z-10" />
      
      {/* Animated Blobs */}
      <motion.div 
        className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 30, 0],
          scale: [1, 1.1, 0.9, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-10 right-20 w-96 h-96 bg-primary-100/20 rounded-full blur-3xl"
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 20, -30, 0],
          scale: [1, 0.9, 1.1, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/3 left-1/4 w-48 h-48 bg-soft-cyan/40 rounded-full blur-2xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Right Side - Text Content */}
          <div className="text-right">
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-medium mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.span 
                className="w-2 h-2 bg-primary-500 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              منصة إدارة المشاريع الاحترافية
            </motion.div>
            
            <motion.h1 
              className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              نعرض أعمال فريقك
              <br />
              <motion.span 
                className="text-primary-500 inline-block"
                animate={{ 
                  textShadow: ['0 0 0px rgba(20,184,166,0)', '0 0 20px rgba(20,184,166,0.3)', '0 0 0px rgba(20,184,166,0)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                بشكل احترافي
              </motion.span>
              <br />
              ونستقبل طلبات
            </motion.h1>
            
            <motion.p 
              className="text-lg text-charcoal/70 mb-8 leading-relaxed max-w-xl mr-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              منصة متكاملة لتنظيم مشاريع فريقك، استقبال طلبات العملاء، وعرض أعمالك
              بطريقة احترافية تعكس جودة خدماتك الرقمية.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4 justify-end"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button 
                className="group flex items-center gap-2 px-8 py-4 bg-primary-500 text-white rounded-2xl text-lg font-bold shadow-lg"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: ['0 4px 20px rgba(20,184,166,0.2)', '0 8px 40px rgba(20,184,166,0.4)', '0 4px 20px rgba(20,184,166,0.2)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{ rotate: [0, 20, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                </motion.svg>
                ابدأ الآن مجاناً
              </motion.button>
              
              <motion.button 
                className="flex items-center gap-2 px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-2xl text-lg font-medium"
                whileHover={{ scale: 1.05, borderColor: '#5eead4', color: '#14b8a6' }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </motion.svg>
                شاهد العرض التوضيحي
              </motion.button>
            </motion.div>
          </div>

          {/* Left Side - Browser Mockup */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, type: "spring" }}
          >
            <motion.div 
              className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Browser Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border-b border-slate-100">
                <div className="flex gap-1.5">
                  <motion.div className="w-3 h-3 rounded-full bg-red-400" whileHover={{ scale: 1.3 }} />
                  <motion.div className="w-3 h-3 rounded-full bg-yellow-400" whileHover={{ scale: 1.3 }} />
                  <motion.div className="w-3 h-3 rounded-full bg-green-400" whileHover={{ scale: 1.3 }} />
                </div>
                <div className="flex-1 mx-4">
                  <motion.div 
                    className="bg-white rounded-lg px-4 py-1.5 text-xs text-slate-400 text-center border border-slate-200"
                    animate={{ backgroundColor: ['#ffffff', '#f0fdfa', '#ffffff'] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    conteam.kesug.com
                  </motion.div>
                </div>
              </div>
              
              {/* Browser Content */}
              <div className="p-8 bg-gradient-to-br from-slate-50 to-primary-50/30">
                <div className="space-y-4">
                  <motion.div 
                    className="flex items-center gap-3 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <motion.div 
                      className="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center shadow-soft"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                      </svg>
                    </motion.div>
                    <div>
                      <motion.div 
                        className="h-3 w-32 bg-primary-200 rounded-full"
                        animate={{ width: ['8rem', '10rem', '8rem'] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <div className="h-2 w-20 bg-slate-200 rounded-full mt-2" />
                    </div>
                  </motion.div>
                  
                  {/* Dashboard Preview */}
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((i) => (
                      <motion.div 
                        key={i} 
                        className="bg-white rounded-xl p-3 shadow-sm border border-slate-100"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 + i * 0.2 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                      >
                        <motion.div 
                          className="w-8 h-8 bg-primary-100 rounded-lg mb-2"
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                        />
                        <div className="h-2 bg-slate-200 rounded-full w-3/4" />
                        <motion.div 
                          className="h-3 bg-primary-400 rounded-full w-1/2 mt-1"
                          animate={{ width: ['50%', '75%', '50%'] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        />
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Chart Area */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                    <div className="flex items-end gap-2 h-20">
                      {[60, 80, 45, 90, 70, 85].map((height, i) => (
                        <motion.div 
                          key={i} 
                          className="flex-1 bg-primary-200 rounded-t-lg"
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 1, delay: 1.5 + i * 0.1 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Elements */}
            <motion.div 
              className="absolute -top-6 -left-6 w-16 h-16 bg-primary-500 rounded-2xl shadow-lg flex items-center justify-center"
              animate={{
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-4 -right-4 w-12 h-12 bg-yellow-400 rounded-xl shadow-lg flex items-center justify-center"
              animate={{
                y: [0, 10, 0],
                rotate: [0, -15, 15, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;