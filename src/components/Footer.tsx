import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="dark-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a2 2 0 00-2 2v1H6a4 4 0 00-4 4v4a4 4 0 004 4h.01a3.5 3.5 0 006.98 0H14a4 4 0 004-4V9a4 4 0 00-4-4h-2V4a2 2 0 00-2-2zm-3 5h6a2 2 0 012 2v3a2 2 0 01-2 2h-1a1 1 0 00-1 1 1.5 1.5 0 01-3 0 1 1 0 00-1-1H6a2 2 0 01-2-2V9a2 2 0 012-2zm2 2.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm4 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"/>
                </svg>
              </div>
              <span className="text-xl font-bold">
                Team <span className="text-primary-300">كن</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              منصة احترافية لإدارة المشاريع واستقبال طلبات العملاء وعرض أعمال فريقك بطريقة منظمة وجذابة.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              {['الرئيسية', 'المشاريع', 'الخدمات', 'من نحن', 'تواصل معنا'].map((link) => (
                <li key={link}>
                  <Link href="/" className="text-white/60 hover:text-primary-300 text-sm transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">خدماتنا</h4>
            <ul className="space-y-2">
              {['تصميم UI/UX', 'أنظمة مخصصة', 'تطبيقات الجوال', 'تطوير الويب'].map((service) => (
                <li key={service}>
                  <Link href="/" className="text-white/60 hover:text-primary-300 text-sm transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                info@conteam.com
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                +966 50 000 0000
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/40 text-sm">
            جميع الحقوق محفوظة © Team <span className="text-primary-300">كن</span> 2026
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;