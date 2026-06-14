import { Home, BookOpen, Monitor, ArrowLeft, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyTemplate = async () => {
    try {
      const response = await fetch('/blogger-theme.xml');
      const text = await response.text();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          throw new Error('Clipboard API not available');
        }
      } catch (err) {
        // Fallback for iframes or older browsers
        const textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy', err);
      alert('حدث خطأ في تحميل الكود! جرب فتحه مباشرة من الرابط /blogger-theme.xml');
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center text-center space-y-4 py-6">
          <h1 className="text-2xl md:text-3xl font-extrabold text-brand-primary dark:text-brand-secondary mb-2 mt-4">
             موسوعة بوحلالة العلمية <span className="text-slate-400 font-light mx-2">|</span> بوابتك إلى المعرفة
          </h1>
          <div className="w-20 h-20 bg-white dark:bg-slate-800 flex items-center justify-center rounded-full text-brand-primary dark:text-brand-secondary shadow-sm mb-4 border-4 border-slate-100 dark:border-slate-700">
            <Home className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">الرئيسية</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg leading-relaxed font-medium">
            مرحباً بك في موسوعة بوحلالة العلمية، منصتك الشاملة للمصادر الأكاديمية والروابط الموثوقة لمختلف التخصصات.
          </p>
          
          <div className="mt-8 bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm w-full max-w-3xl hover:border-brand-primary/30 dark:hover:border-brand-secondary/30 transition-all duration-300 hover:shadow-xl group">
             <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-brand-primary dark:group-hover:text-brand-secondary transition-colors">اختر تخصصاً من القائمة الجانبية</h3>
             <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">تصفح مجموعة واسعة من المصادر الأكاديمية والروابط الموثوقة المرتبة بدقة لتسهيل رحلتك التعليمية المتميزة.</p>
          </div>
      </div>

      <section className="relative overflow-hidden bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 p-8 lg:p-12 transition-colors duration-300 mb-12">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-secondary via-transparent to-transparent pointer-events-none" />
        <div className="relative flex flex-col-reverse lg:flex-row items-center gap-12 text-right">
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 text-brand-primary dark:text-brand-secondary text-sm font-semibold mb-2 shadow-sm">
              <BookOpen className="w-4 h-4" /> بوابتك إلى المعرفة
            </div>
            <h2 className="text-4xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.3]">
              موسوعة <span className="text-brand-secondary">بوحلالة</span><br className="hidden lg:block"/> العلمية
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
              منصة علمية عربية متخصصة توفر أهم المصادر، الأبحاث، والمقالات في الطب، الصيدلة، التكنولوجيا، والعلوم الحديثة في مكان واحد.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
               <a href="#recent-articles" className="flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/90 dark:bg-brand-secondary dark:hover:bg-brand-secondary/90 dark:text-slate-900 text-white px-8 py-3.5 rounded-xl font-bold transition-transform hover:-translate-y-1 shadow-lg">
                 ابدأ التعلم الآن <ArrowLeft className="w-4 h-4" />
               </a>
               <button 
                 onClick={handleCopyTemplate}
                 className="flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-brand-primary dark:text-brand-secondary border border-slate-200 dark:border-slate-700 px-8 py-3.5 rounded-xl font-bold transition-all shadow-md cursor-pointer"
               >
                 {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                 {copied ? 'تم نسخ القالب!' : 'نسخ كود قالب بلوجر'}
               </button>
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative">
               <div className="absolute inset-0 bg-brand-secondary blur-[80px] opacity-20 rounded-full" />
               <img 
                 alt="Science and knowledge" 
                 src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600&h=450"
                 className="relative rounded-3xl shadow-2xl object-cover w-full max-w-[500px] h-[350px] lg:h-[400px] border-[6px] border-white dark:border-slate-700" 
               />
               <a href="https://app.answerthis.io/%E2%80%A2" target="_blank" rel="noreferrer" className="absolute -bottom-6 -right-6 lg:-left-6 lg:right-auto bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100 dark:border-slate-700 hover:-translate-y-1 hover:shadow-2xl transition-all cursor-pointer max-w-xs">
                  <div className="bg-brand-secondary/20 p-3 rounded-xl text-brand-secondary shrink-0">
                     <Monitor className="w-6 h-6" />
                  </div>
                  <div>
                     <p className="text-sm text-slate-700 dark:text-slate-300 font-bold leading-snug">كنز أكثر من 200مليون ورقة بحثية علمية لأساتذة وللمعلمين والمعلمات وللطلاب الدراسات العليا</p>
                  </div>
               </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
