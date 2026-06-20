import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-off-white">
      <div className="text-center p-8">
        <div className="text-9xl font-extrabold text-primary-200 mb-4">404</div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">الصفحة غير موجودة</h2>
        <p className="text-slate-500 mb-8">عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary-500 text-white rounded-2xl text-lg font-bold hover:bg-primary-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}