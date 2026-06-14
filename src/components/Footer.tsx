export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-10 mt-auto">
      <div className="px-4 lg:px-8 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-right">
          <h2 className="text-2xl font-bold text-brand-primary dark:text-white mb-2 tracking-tight">موسوعة بوحلالة العلمية</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 w-full max-w-md">
            منصة علمية عربية متخصصة في الطب، الصيدلة، التكنولوجيا، والعلوم الحديثة. بوابتك الدائمة نحو المعرفة الموثوقة.
          </p>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="flex gap-4 mb-2">
            <a href="#" className="text-slate-400 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors font-semibold text-sm">سياسة الخصوصية</a>
            <a href="#" className="text-slate-400 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors font-semibold text-sm">اتصل بنا</a>
          </div>
          <div className="text-center md:text-left text-sm font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-6 py-3 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
            تم التصميم بواسطة <span className="text-brand-primary dark:text-brand-secondary font-black tracking-wide ml-1">BOUHLALA - M</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
