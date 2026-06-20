import React from 'react';
import { projects } from '@/lib/data';

const Projects: React.FC = () => {
  return (
    <section className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-primary-600 rounded-full text-sm font-medium mb-4 shadow-sm">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            أحدث الأعمال
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4">
            مشاريعنا
            <span className="text-primary-500"> المميزة</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            نفتخر بمجموعة من المشاريع الناجحة التي تعكس خبرتنا وجودة عملنا في مختلف المجالات الرقمية.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-card card-shadow-hover border border-slate-50"
            >
              <div className="bg-gradient-to-br from-slate-50 to-primary-50/30 p-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 border-b border-slate-100">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-red-400 transition-colors" />
                      <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-yellow-400 transition-colors" />
                      <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-green-400 transition-colors" />
                    </div>
                  </div>
                  <div className="p-6 flex items-center justify-center">
                    <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center shadow-soft">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  {project.isFeatured && (
                    <span className="px-2.5 py-1 bg-primary-50 text-primary-600 text-xs font-bold rounded-full">
                      مميز
                    </span>
                  )}
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-50 text-slate-500 text-xs font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">{project.description}</p>
                <button className="flex items-center gap-2 text-primary-500 text-sm font-bold hover:text-primary-600 transition-colors">
                  عرض التفاصيل
                  <svg className="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-500 rounded-2xl text-lg font-bold border-2 border-primary-100 hover:border-primary-300 shadow-soft hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1">
            عرض جميع المشاريع
            <svg className="w-5 h-5 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;