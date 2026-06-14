import { X, GraduationCap, ArrowLeft, ArrowRight, BookOpen, Scale, Globe, Stethoscope, Bot, Monitor, Activity, HeartPulse, Pill, FlaskConical, Microscope, Baby, TestTubes, Dna } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ModalType } from '../App';

interface ModalsProps {
  activeModal: ModalType;
  setActiveModal: (modal: ModalType) => void;
  closeModals: () => void;
}

export default function Modals({ activeModal, setActiveModal, closeModals }: ModalsProps) {
  return (
    <AnimatePresence>
      {/* Islamiyat Modal */}
      {activeModal === 'islamiyat' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[100] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div 
            className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative">
              <div className="flex items-center gap-3 text-brand-primary dark:text-brand-secondary">
                 <h2 className="text-3xl font-bold">إسلاميات</h2>
                 <span className="text-3xl">🕌</span>
              </div>
              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar text-right" dir="rtl">
              <section className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <GraduationCap className="text-brand-secondary w-5 h-5" />
                  الجامعات والمعاهد الإسلامية التي تُدرِّس علوم القرآن الكريم والسنة النبوية
                </h3>
                <button onClick={() => setActiveModal('universities')} className="group flex items-center justify-between w-full p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-brand-secondary dark:hover:border-brand-secondary transition-colors text-right cursor-pointer">
                  <span className="font-bold text-brand-primary dark:text-brand-secondary group-hover:text-brand-secondary dark:group-hover:text-cyan-400">تصفح قائمة الجامعات والمنح الدراسية</span>
                  <ArrowLeft className="text-slate-400 group-hover:text-brand-secondary group-hover:-translate-x-1 transition-all w-4 h-4" />
                </button>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <BookOpen className="text-slate-700 dark:text-slate-300 w-5 h-5" />
                  <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary">القرآن الكريم</h3>
                </div>
                <ul className="space-y-4 pr-2">
                  <li><a href="https://quran.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">Quran.com - تلاوة وترجمة</a></li>
                  <li><a href="https://surahquran.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">SurahQuran.com - المصحف الإلكتروني</a></li>
                  <li><a href="http://tanzil.net/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">Tanzil.net - تنزيل القرآن</a></li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-2xl">🌸</span>
                  <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary">السنة النبوية</h3>
                </div>
                <ul className="space-y-4 pr-2">
                  <li><a href="https://sunnah.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">Sunnah.com - كتب الحديث</a></li>
                  <li><a href="https://dorar.net/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">دورار - موسوعة الأحاديث</a></li>
                  <li><a href="http://hadithcollection.com/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">HadithCollection.com</a></li>
                </ul>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
                   <Scale className="text-slate-700 dark:text-slate-300 w-5 h-5" />
                   <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary">الشريعة الإسلامية</h3>
                </div>
                <ul className="space-y-4 pr-2">
                  <li><a href="https://islamqa.info/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">الإسلام سؤال وجواب</a></li>
                  <li><a href="https://binbaz.org.sa/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">موقع الشيخ ابن باز</a></li>
                  <li><a href="https://alifta.gov.sa/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">اللجنة الدائمة للبحوث العلمية والإفتاء</a></li>
                  <li><a href="https://islamweb.net/" target="_blank" rel="noreferrer" className="text-brand-secondary hover:text-brand-primary dark:hover:text-cyan-400 font-medium hover:underline transition-colors block">إسلام ويب</a></li>
                </ul>
              </section>
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4 bg-slate-50 dark:bg-slate-800/50 w-full">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">تم تصميم هذا التطبيق من طرف BOUHLALA - M</p>
              <button onClick={closeModals} className="px-8 py-3 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold rounded-xl transition-colors shadow-md w-full max-w-[280px] border-none cursor-pointer">
                العودة إلى القائمة الرئيسية
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Universities Modal */}
      {activeModal === 'universities' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[110] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div 
            className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-brand-primary/5 dark:bg-slate-800/50">
              <button onClick={() => setActiveModal('islamiyat')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-brand-primary dark:hover:text-brand-secondary hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <GraduationCap className="text-brand-secondary w-12 h-12 mb-3 mt-4" />
              <h2 className="text-xl md:text-2xl font-bold text-center text-brand-primary dark:text-brand-secondary leading-snug px-8">
                بعض أشهر الجامعات والمعاهد الإسلامية التي تُدرِّس علوم القرآن الكريم والسنة النبوية، وتُعد من المؤسسات المعروفة عالميًا في الدراسات الشرعية
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar text-right" dir="rtl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'جامعة الأزهر', desc: 'من أقدم وأشهر الجامعات الإسلامية في العالم، وتضم كليات متخصصة في: القرآن وعلومه، الحديث الشريف وعلومه، الشريعة الإسلامية، الدعوة الإسلامية.', url: 'https://azhar.edu.eg/' },
                  { title: 'الجامعة الإسلامية بالمدينة المنورة', desc: 'تشتهر بتدريس: السنة النبوية وعلوم الحديث، التفسير وعلوم القرآن، العقيدة والشريعة، وتوفر منحًا للطلاب الدوليين.', url: 'https://iu.edu.sa/' },
                  { title: 'جامعة أم القرى', desc: 'تضم كلية الدعوة وأصول الدين، وأقسامًا متخصصة في: القراءات، التفسير، السنة وعلومها.', url: 'https://uqu.edu.sa/' },
                  { title: 'جامعة القرآن الكريم والعلوم الإسلامية', desc: 'جامعة متخصصة في علوم القرآن والسنة واللغة العربية والشريعة الإسلامية.', url: 'https://quran-unv.edu.sd/' },
                  { title: 'جامعة قطر – كلية الشريعة', desc: 'توفر برامج: بكالوريوس في القرآن والسنة، ماجستير في التفسير وعلوم القرآن، السنة وعلوم الحديث.', url: 'https://www.qu.edu.qa/ar/sharia' },
                  { title: 'جامعة القصيم', desc: 'تضم برامج متقدمة في: السنة وعلومها، القرآن وعلومه، الدراسات الشرعية.', url: 'https://www.qu.edu.sa/' },
                  { title: 'الجامعة الإسلامية العالمية بماليزيا', desc: 'جامعة حديثة تجمع بين العلوم الشرعية والعلوم المعاصرة، وتستقبل طلابًا من مختلف الدول.', url: 'http://www.iium.edu.my/' },
                  { title: 'جامعة منهاج النبوة', desc: 'جامعة تهتم بدراسة القرآن والسنة وفق المنهج الشرعي، وتوفر الدراسة عن بُعد أيضًا.', url: 'https://www.google.com/search?q=جامعة+منهاج+النبوة' },
                ].map((uni, idx) => (
                  <a key={idx} href={uni.url} target="_blank" rel="noreferrer" className="group p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-brand-secondary transition-all hover:bg-white shadow-sm block">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center justify-between group-hover:text-brand-secondary transition-colors">
                      {uni.title} <ArrowLeft className="w-4 h-4 text-slate-400 rotate-45" />
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{uni.desc}</p>
                  </a>
                ))}
              </div>

              <div className="h-px bg-slate-200 dark:bg-slate-800 w-full my-8" />

              <div>
                 <h3 className="text-xl font-bold text-brand-primary dark:text-brand-secondary mb-6 flex items-center gap-2">
                   <Globe className="w-6 h-6" /> روابط إضافية مفيدة لطلبة العلم
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-emerald-50 dark:bg-emerald-900/10 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-800/30">
                       <h4 className="font-bold text-emerald-800 dark:text-emerald-400 mb-4 border-b border-emerald-200 dark:border-emerald-800 pb-2">جامعات ومعاهد للدراسة عن بُعد</h4>
                       <ul className="space-y-3">
                         <li><a href="https://www.kiu.org/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-emerald-500" /> جامعة المعرفة العالمية</a></li>
                         <li><a href="https://www.zadacademy.com/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-emerald-500" /> أكاديمية زاد (برنامج علمي)</a></li>
                         <li><a href="https://www.mediu.edu.my/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-emerald-500" /> جامعة المدينة العالمية</a></li>
                       </ul>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/10 p-5 rounded-2xl border border-blue-100 dark:border-blue-800/30">
                       <h4 className="font-bold text-blue-800 dark:text-blue-400 mb-4 border-b border-blue-200 dark:border-blue-800 pb-2">المنح والجامعات المجانية</h4>
                       <ul className="space-y-3">
                         <li><a href="https://www.google.com/search?q=أفضل+الجامعات+المجانية+للبكالوريوس+في+الشريعة+الإسلامية" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-blue-600 dark:hover:text-blue-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-blue-500" /> أفضل الجامعات المجانية لدراسة الشريعة</a></li>
                         <li><a href="https://www.google.com/search?q=منح+دراسية+مجانبة+ممولة+بالكامل+لدراسة+الشريعة+في+السعودية+أو+الدول+العربية" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-blue-600 dark:hover:text-blue-300 transition-colors text-slate-700 dark:text-slate-300"><ArrowLeft className="w-3.5 h-3.5 text-blue-500" /> جامعات توفر منحًا كاملة</a></li>
                       </ul>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Higher Studies Modal */}
      {activeModal === 'higherStudies' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[100] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div 
            className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-brand-primary/5 dark:bg-slate-800/50">
              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer flex items-center justify-center">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Stethoscope className="w-8 h-8" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-center text-brand-primary dark:text-brand-secondary px-4 w-full" dir="rtl">
                كل تخصصات الطب البشري
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar text-right" dir="rtl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button onClick={() => setActiveModal('generalMedicine')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">1</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">تخصص الطب البشري (Medicine)</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                <button onClick={() => setActiveModal('obstetricsGynecology')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-pink-300 dark:hover:border-pink-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400 flex items-center justify-center font-bold text-sm shrink-0">1.1</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">طب النساء والتوليد (Obstetrics &amp; Gynecology)</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-pink-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                <button onClick={() => setActiveModal('dentistry')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">2</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">تخصص طب الأسنان (Dentistry)</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                <button onClick={() => setActiveModal('nursing')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">4</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">تخصص التمريض (Nursing)</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                <button onClick={() => setActiveModal('pharmacy')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">3</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">تخصص الصيدلة (Pharmacy)</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                <button onClick={() => setActiveModal('pediatrics')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">5</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">طب الأطفال (Pediatrics)</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                <button onClick={() => setActiveModal('appliedSciences')} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md text-right w-full cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">6</div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">تخصص العلوم الطبية التطبيقية</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1 shrink-0" />
                </button>
                {[
                  { name: 'تخصص العلاج الطبيعي', num: 7 },
                  { name: 'تخصص التصوير الطبي والأشعة', num: 8 },
                ].map((field) => (
                  <a key={field.num} href={`/search/label/${field.name.split(' (')[0]}`} className="group flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-800 transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">{field.num}</div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{field.name}</span>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-all group-hover:-translate-x-1" />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4 bg-slate-50 dark:bg-slate-800/50 w-full">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">تم تصميم هذا التطبيق من طرف BOUHLALA - M</p>
              <button onClick={closeModals} className="px-8 py-3 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold rounded-xl transition-colors shadow-md w-full max-w-[280px] bg-transparent border-none cursor-pointer">
                العودة إلى القائمة الرئيسية
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* General Medicine Modal */}
      {activeModal === 'generalMedicine' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[120] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div 
            className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-brand-primary/5 dark:bg-slate-800/50">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-brand-primary dark:hover:text-brand-secondary hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Stethoscope className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-brand-primary dark:text-brand-secondary leading-snug px-8 mb-2" dir="rtl">
                قائمة شاملة ومفيدة لطلاب الطب العام (Médecine Générale)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                 إذا كنت طالب طب عام، فهذه من أفضل المنصات والمراجع العالمية التي ينصح بها أساتذة الطب والطلاب حول العالم، وتساعدك في الدراسة السريرية والأكاديمية والتحضير للامتحانات.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-6 max-w-4xl mx-auto w-full">
                {/* 1. المراجع الطبية الأساسية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" /> 1. المراجع الطبية الأساسية
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                     <a href="https://www.msdmanuals.com/professional" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">MSD Manuals Professional</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">يُعد من أشهر المراجع الطبية المجانية في العالم، ويحتوي على آلاف المقالات الطبية.</p>
                     </a>
                     <a href="https://www.merckmanuals.com/professional" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Merck Manuals Professional</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مرجع طبي موثوق يستخدمه الأطباء والطلاب منذ أكثر من قرن.</p>
                     </a>
                     <a href="https://www.amboss.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition lg:col-span-2">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">AMBOSS</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">منصة تعليمية متكاملة تجمع بين مكتبة طبية حديثة، آلاف الأسئلة، أدوات سريرية، ومراجعات للامتحانات.</p>
                     </a>
                     <a href="https://accessmedicine.mhmedical.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition lg:col-span-2">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">AccessMedicine (McGraw Hill)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مكتبة ضخمة تضم أشهر الكتب الطبية العالمية وتوفر حالات سريرية وفيديوهات تعليمية.</p>
                     </a>
                  </div>
                </div>

                {/* 2. أهم الكتب الطبية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-500" /> 2. أهم الكتب الطبية
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">الطب الباطني</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                           <a href="https://accessmedicine.mhmedical.com/Book.aspx?bookid=3095" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Harrison's Principles of Internal Medicine</a>
                           <a href="https://www.intl.elsevierhealth.com/davidsons-principles-and-practice-of-medicine-9780702083471.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Davidson's Principles and Practice of Medicine</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">علم وظائف الأعضاء</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://www.us.elsevierhealth.com/guyton-and-hall-textbook-of-medical-physiology-9780323597128.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Guyton and Hall Textbook of Medical Physiology</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">علم الأمراض</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://www.us.elsevierhealth.com/robbins-and-cotran-pathologic-basis-of-disease-9780323531139.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Robbins and Cotran Pathologic Basis of Disease</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">التشريح</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://www.us.elsevierhealth.com/grays-anatomy-for-students-9780323393041.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Gray's Anatomy for Students</a>
                          <a href="https://www.us.elsevierhealth.com/netter-atlas-of-human-anatomy-classic-regional-approach-9780323680424.html" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Netter Atlas of Human Anatomy</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 md:col-span-2 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">علم الأدوية</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://accessmedicine.mhmedical.com/Book.aspx?bookid=2988" target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition w-fit">Katzung Basic and Clinical Pharmacology</a>
                        </div>
                     </div>
                  </div>
                </div>

                {/* 3. منصات الفيديو التعليمية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-blue-500" /> 3. منصات الفيديو التعليمية
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <a href="https://www.osmosis.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Osmosis</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">فيديوهات ورسوم توضيحية مبسطة تساعد على فهم الأمراض والفيزيولوجيا.</p>
                     </a>
                     <a href="https://www.lecturio.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Lecturio Medical Education</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">دروس ومحاضرات واختبارات للطلاب.</p>
                     </a>
                     <a href="https://onlinemeded.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">OnlineMedEd</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">ممتاز للمرحلة السريرية والتدريب السريري ومراجعة معلوماتك.</p>
                     </a>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">قنوات يوتيوب موصى بها</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400" dir="ltr">Ninja Nerd, Osmosis, Strong Medicine, Armando Hasudungan, MedCram</p>
                     </div>
                  </div>
                </div>

                {/* 4. قواعد البيانات الطبية والبحث العلمي */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-500" /> 4. قواعد البيانات الطبية والبحث العلمي
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">PubMed</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">أكبر قاعدة بيانات للأبحاث الطبية الحيوية في العالم.</p>
                     </a>
                     <a href="https://www.cochranelibrary.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Cochrane Library</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مصدر للمراجعات المنهجية المبنية على الدليل.</p>
                     </a>
                     <a href="https://scholar.google.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">Google Scholar</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">للبحث عن الدراسات والأبحاث العلمية.</p>
                     </a>
                     <a href="https://clinicaltrials.gov/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-1">ClinicalTrials.gov</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">قاعدة بيانات التجارب السريرية العالمية.</p>
                     </a>
                  </div>
                </div>

                {/* 5. تطبيقات مفيدة لطلاب الطب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-blue-500" /> 5. تطبيقات مفيدة لطلاب الطب
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                     <a href="https://apps.ankiweb.net/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">Anki</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">المراجعة المتباعدة</p>
                     </a>
                     <a href="https://3d4medical.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">Complete Anatomy</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">تشريح ثلاثي الأبعاد</p>
                     </a>
                     <a href="https://www.mdcalc.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">MDCalc</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">حاسبات سريرية</p>
                     </a>
                     <a href="https://www.medscape.com/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition text-center">
                        <h4 className="font-bold text-blue-600 dark:text-blue-400">Medscape</h4>
                        <p className="text-xs mt-1 text-slate-600 dark:text-slate-400">أخبار وأدوية</p>
                     </a>
                  </div>
                </div>

                {/* 6. أفضل الجامعات لدراسة الطب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-500" /> 6. أفضل الجامعات لدراسة الطب
                  </h3>
                  <div className="grid gap-2">
                     <a href="https://hms.harvard.edu/" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">Harvard Medical School</span>
                     </a>
                     <a href="https://www.hopkinsmedicine.org/som" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">Johns Hopkins University School of Medicine</span>
                     </a>
                     <a href="https://med.stanford.edu/" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">Stanford School of Medicine</span>
                     </a>
                     <a href="https://www.medsci.ox.ac.uk/" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition flex items-center gap-3">
                         <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"/> <span className="font-semibold text-slate-800 dark:text-slate-200" dir="ltr">University of Oxford Medical Sciences Division</span>
                     </a>
                  </div>
                </div>

                {/* 7. خطة دراسة مقترحة لطالب الطب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-500" /> 7. خطة دراسة مقترحة لطالب الطب
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 pb-2 mb-2">السنة الأولى والثانية</h4>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc list-inside">
                           <li>التشريح (Gray's + Netter)</li>
                           <li>الفيزيولوجيا (Guyton)</li>
                           <li>الكيمياء الحيوية</li>
                           <li>Anki يومياً</li>
                        </ul>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 pb-2 mb-2">السنوات السريرية</h4>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 list-disc list-inside" dir="ltr">
                           <li className="text-right">Harrison</li>
                           <li className="text-right">Davidson</li>
                           <li className="text-right">AMBOSS</li>
                           <li className="text-right">MSD Manuals</li>
                           <li className="text-right">الحالات السريرية</li>
                        </ul>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 pb-2 mb-2">الامتياز والتدريب</h4>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2 list-disc list-inside">
                           <li>قراءة الإرشادات السريرية الحديثة</li>
                           <li>متابعة PubMed</li>
                           <li>تعلم الطب المبني على الدليل (Evidence-Based Medicine)</li>
                        </ul>
                     </div>
                  </div>
                </div>

                {/* الخلاصة */}
                <div className="p-6 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30 text-center">
                   <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400 mb-3">الخلاصة</h3>
                   <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed max-w-2xl mx-auto">
                      إذا كنت ستختار 5 مصادر فقط، فاجعلها: <br/> <strong className="text-blue-600 dark:text-blue-300" dir="ltr">AMBOSS, MSD Manuals, Harrison's Principles of Internal Medicine, PubMed, Anki.</strong><br/> هذه المجموعة وحدها كافية لبناء أساس علمي قوي ومواكبة أحدث المعارف الطبية.
                   </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-brand-primary dark:bg-brand-secondary text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Obstetrics & Gynecology Modal */}
      {activeModal === 'obstetricsGynecology' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[120] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div 
            className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-pink-50 dark:bg-pink-900/10">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Stethoscope className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-pink-600 dark:text-pink-400 leading-snug px-8 mb-2" dir="rtl">
                الدليل الشامل لتخصص طب النساء والتوليد (Obstetrics & Gynecology)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                 تخصص يجمع بين الرعاية الطبية والجراحية لصحة المرأة، ويشمل متابعة الحمل والولادة والأمراض النسائية. إليك أهم الأقسام والمراجع التي تهمك.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-6 max-w-4xl mx-auto w-full">
                {/* 1. أقسام التخصص */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-pink-500" /> 1. الأقسام الفرعية (Subspecialties)
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-pink-600 dark:text-pink-400 mb-1">طب الأم والجنين (Maternal-Fetal Medicine)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">التعامل مع حالات الحمل عالية الخطورة والأمراض المصاحبة للحمل.</p>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-pink-600 dark:text-pink-400 mb-1">طب الأورام النسائية (Gynecologic Oncology)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">تشخيص وعلاج أورام الجهاز التناسلي الأنثوي (مثل أورام الرحم والمبيض).</p>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-pink-600 dark:text-pink-400 mb-1">طب الغدد الصماء التناسلية والعقم (REI)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">علاج مشاكل الخصوبة وتقنيات المساعدة على الإنجاب (مثل أطفال الأنابيب).</p>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-pink-600 dark:text-pink-400 mb-1">طب النساء البولي (Urogynecology)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">التعامل مع اضطرابات قاع الحوض وسلس البول.</p>
                     </div>
                  </div>
                </div>

                {/* 2. المراجع العلمية والكتب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-pink-500" /> 2. المراجع العلمية والكتب الأساسية
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">طب التوليد (Obstetrics)</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                           <a href="https://www.accessmedicine.com/Book.aspx?bookid=2122" target="_blank" rel="noreferrer" className="text-sm font-medium text-pink-600 dark:text-pink-400 hover:text-pink-800 dark:hover:text-pink-300 hover:underline transition w-fit">Williams Obstetrics</a>
                           <a href="https://elsevier.com/gabbe" target="_blank" rel="noreferrer" className="text-sm font-medium text-pink-600 dark:text-pink-400 hover:text-pink-800 dark:hover:text-pink-300 hover:underline transition w-fit">Obstetrics: Normal and Problem Pregnancies (Gabbe)</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">طب النساء (Gynecology)</h4>
                        <div className="flex flex-col gap-2 flex-1 justify-end" dir="ltr">
                          <a href="https://www.accessmedicine.com/Book.aspx?bookid=2759" target="_blank" rel="noreferrer" className="text-sm font-medium text-pink-600 dark:text-pink-400 hover:text-pink-800 dark:hover:text-pink-300 hover:underline transition w-fit">Williams Gynecology</a>
                          <a href="https://www.elsevier.com/books/comprehensive-gynecology/lobo/978-0-323-32287-4" target="_blank" rel="noreferrer" className="text-sm font-medium text-pink-600 dark:text-pink-400 hover:text-pink-800 dark:hover:text-pink-300 hover:underline transition w-fit">Comprehensive Gynecology</a>
                        </div>
                     </div>
                  </div>
                </div>

                {/* 3. الروابط والمنظمات المهنية الجديرة بالاهتمام */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-pink-500" /> 3. المنظمات الموثوقة (Guidelines)
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2">
                     <a href="https://www.acog.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-pink-300 dark:hover:border-pink-700 transition">
                        <h4 className="font-bold text-pink-600 dark:text-pink-400 mb-1">ACOG</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">الكلية الأمريكية لأطباء النساء والتوليد (المرجع الأول للتوصيات السريرية).</p>
                     </a>
                     <a href="https://www.rcog.org.uk/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-pink-300 dark:hover:border-pink-700 transition">
                        <h4 className="font-bold text-pink-600 dark:text-pink-400 mb-1">RCOG</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">الكلية الملكية للمملكة المتحدة لأطباء النساء والتوليد (Green-top Guidelines). </p>
                     </a>
                     <a href="https://www.figo.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-pink-300 dark:hover:border-pink-700 transition lg:col-span-2">
                        <h4 className="font-bold text-pink-600 dark:text-pink-400 mb-1">FIGO</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">الاتحاد الدولي لطب النساء والتوليد (مهم للتصنيفات العالمية وحقوق صحة المرأة).</p>
                     </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Dentistry Modal */}
      {activeModal === 'dentistry' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[120] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div 
            className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-teal-50 dark:bg-teal-900/10">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Activity className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-teal-600 dark:text-teal-400 leading-snug px-8 mb-2" dir="rtl">
                تخصص طب الأسنان (Dentistry)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                يُعد تخصّص طب الأسنان من أهم التخصصات الطبية التي تجمع بين العلوم الأساسية والمهارات السريرية والجراحة والتقنيات الرقمية الحديثة. وتهدف برامج طب الأسنان إلى إعداد طبيب قادر على تشخيص أمراض الفم والأسنان والوقاية منها وعلاجها وفق المعايير العالمية.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-8 max-w-5xl mx-auto w-full">
                
                {/* 1. التخصصات الرئيسية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-teal-500" /> أولاً: التخصصات الرئيسية في طب الأسنان
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                     {[
                        { title: "طب الأسنان العام", desc: "General Dentistry" },
                        { title: "جراحة الفم والوجه والفكين", desc: "Oral & Maxillofacial Surgery" },
                        { title: "تقويم الأسنان", desc: "Orthodontics" },
                        { title: "علاج جذور الأسنان", desc: "Endodontics" },
                        { title: "تركيبات الأسنان", desc: "Prosthodontics" },
                        { title: "طب أسنان الأطفال", desc: "Pediatric Dentistry" },
                        { title: "أمراض اللثة", desc: "Periodontology" },
                        { title: "أشعة الفم والأسنان", desc: "Oral Radiology" },
                        { title: "طب الفم والتشخيص", desc: "Oral Medicine" },
                        { title: "أمراض الفم والأنسجة", desc: "Oral Pathology" },
                        { title: "الصحة العامة للأسنان", desc: "Dental Public Health" },
                        { title: "زراعة الأسنان", desc: "Implantology" },
                        { title: "طب الأسنان الرقمي", desc: "Digital Dentistry" },
                     ].map((spec, i) => (
                       <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">{spec.title}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium" dir="ltr">{spec.desc}</p>
                       </div>
                     ))}
                  </div>
                </div>

                {/* 2. الكتب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-teal-500" /> أفضل الكتب العالمية لطلاب طب الأسنان
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-bold text-teal-700 dark:text-teal-300 mb-3 block">السنة الأولى والثانية</h4>
                      <div className="grid gap-3 md:grid-cols-2">
                         {[
                           { subject: "تشريح الأسنان", books: ["Wheeler's Dental Anatomy", "Woelfel's Dental Anatomy"] },
                           { subject: "علم الأنسجة الفموية", books: ["Oral Histology – Ten Cate"] },
                           { subject: "علم وظائف الأعضاء", books: ["Guyton & Hall Physiology"] },
                           { subject: "التشريح العام", books: ["Gray's Anatomy for Students"] },
                           { subject: "الكيمياء الحيوية", books: ["Harper's Illustrated Biochemistry"] }
                         ].map((item, i) => (
                           <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                              <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">{item.subject}</h5>
                              <ul className="text-sm font-medium text-teal-600 dark:text-teal-400 space-y-1" dir="ltr">
                                {item.books.map((book, j) => <li key={j}>• {book}</li>)}
                              </ul>
                           </div>
                         ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-teal-700 dark:text-teal-300 mb-3 block">السنوات السريرية</h4>
                      <div className="grid gap-3 md:grid-cols-2">
                         {[
                           { subject: "علاج الجذور", books: ["Cohen's Pathways of the Pulp"] },
                           { subject: "أمراض اللثة", books: ["Carranza's Clinical Periodontology"] },
                           { subject: "تقويم الأسنان", books: ["Contemporary Orthodontics (Proffit)"] },
                           { subject: "طب أسنان الأطفال", books: ["McDonald and Avery Dentistry for Child and Adolescent"] },
                           { subject: "جراحة الفم", books: ["Peterson's Principles of Oral and Maxillofacial Surgery"] },
                           { subject: "التركيبات السنية", books: ["Shillingburg Fundamentals of Fixed Prosthodontics"] },
                           { subject: "طب الفم", books: ["Burket's Oral Medicine"] },
                           { subject: "الأشعة", books: ["White & Pharoah Oral Radiology"] }
                         ].map((item, i) => (
                           <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                              <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">{item.subject}</h5>
                              <ul className="text-sm font-medium text-teal-600 dark:text-teal-400 space-y-1" dir="ltr">
                                {item.books.map((book, j) => <li key={j}>• {book}</li>)}
                              </ul>
                           </div>
                         ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. الجامعات والمنظمات */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-teal-500" /> أفضل كليات طب الأسنان في العالم
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">الولايات المتحدة</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                          <a href="https://hsdm.harvard.edu/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Harvard School of Dental Medicine</a>
                          <a href="https://dent.umich.edu/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• University of Michigan School of Dentistry</a>
                          <a href="https://dentistry.ucla.edu/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• UCLA School of Dentistry</a>
                          <a href="https://www.dental.upenn.edu/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• University of Pennsylvania School of Dental Medicine</a>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">المملكة المتحدة</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                          <a href="https://www.kcl.ac.uk/dentistry" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• King's College London Dental Institute</a>
                          <a href="https://www.ucl.ac.uk/eastman/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• University College London Eastman Dental Institute</a>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">السويد و هونغ كونغ</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                          <a href="https://ki.se/en/dentmed" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Karolinska Institute (Sweden)</a>
                          <a href="https://facdent.hku.hk/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Faculty of Dentistry University of Hong Kong</a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-teal-500" /> أهم الجمعيات والمنظمات العالمية
                    </h3>
                    <div className="space-y-4">
                      <a href="https://www.ada.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700 transition">
                        <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">American Dental Association (ADA)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">توفر مكتبة ضخمة تشمل قواعد بيانات وأبحاث وكتب إلكترونية وموارد تعليمية.</p>
                      </a>
                      <a href="https://www.fdiworlddental.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700 transition">
                        <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">FDI World Dental Federation</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">أكبر منظمة عالمية تمثل أطباء الأسنان وتوفر سياسات تعليمية ومراجع ودورات مجانية.</p>
                      </a>
                      <a href="https://www.adea.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700 transition">
                        <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">American Dental Education Association (ADEA)</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">تقدم معلومات عن برامج طب الأسنان والتدريب والقبول والبحث العلمي.</p>
                      </a>
                      <a href="https://www.rcseng.ac.uk/dental-faculties/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700 transition">
                        <h4 className="font-bold text-teal-600 dark:text-teal-400 mb-1">Royal College of Surgeons England Dental Faculty</h4>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 4. منصات الكورسات، المجلات، وقواعد البيانات */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-teal-500" /> التعليم المستمر، الأبحاث، والذكاء الاصطناعي
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-teal-700 dark:text-teal-300 mb-2">كورسات مجانية عالمية</h4>
                      <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                        <a href="https://www.fdiworlddental.org/fdi-mooc" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• FDI MOOCs (Online Courses)</a>
                        <a href="https://www.coursera.org/search?query=dentistry" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Coursera Dentistry Courses</a>
                        <a href="https://www.edx.org/search?q=dentistry" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• edX Health Sciences Courses</a>
                        <a href="https://www.futurelearn.com/subjects/healthcare-and-medicine-courses/dentistry" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• FutureLearn Dentistry Courses</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-teal-700 dark:text-teal-300 mb-2">قواعد البيانات والمجلات</h4>
                      <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                        <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• PubMed / Google Scholar</a>
                        <a href="https://www.cochranelibrary.com/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Cochrane Library</a>
                        <a href="https://www.ada.org/en/resources/ada-library" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• ADA Library &amp; Archives</a>
                        <a href="https://jada.ada.org/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• JADA</a>
                        <a href="https://journals.sagepub.com/home/jdr" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Journal of Dental Research</a>
                        <a href="https://link.springer.com/journal/10515" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Clinical Oral Investigations</a>
                        <a href="https://onlinelibrary.wiley.com/journal/13652591" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• International Endodontic Journal</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-teal-700 dark:text-teal-300 mb-2">تعليم المهارات والأطالس</h4>
                      <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                         <a href="https://www.dentalxp.com/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Dental XP / Spear Education</a>
                         <a href="https://styleitaliano.org/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Style Italiano Endodontics</a>
                         <a href="https://www.dentaltown.com/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Dental Town</a>
                         <a href="https://html5.med.upenn.edu/DentalAnatomy/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Dental Anatomy Atlas</a>
                         <a href="https://anatomyzone.com/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• AnatomyZone</a>
                         <a href="https://radiopaedia.org/" target="_blank" rel="noreferrer" className="text-teal-600 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 hover:underline transition">• Radiopaedia</a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-5 bg-teal-50 dark:bg-teal-900/20 rounded-xl border border-teal-100 dark:border-teal-800">
                    <h4 className="font-bold text-teal-800 dark:text-teal-200 mb-2 flex items-center gap-2">
                       <Bot className="w-5 h-5" /> الذكاء الاصطناعي وطب الأسنان
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                       أصبح الذكاء الاصطناعي جزءاً مهماً من التشخيص وتحليل الصور الشعاعية وتخطيط العلاج الرقمي وزراعة الأسنان. وتشير الأبحاث الحديثة إلى تطور أنظمة ذكاء اصطناعي متخصصة قادرة على تحليل صور الأسنان والاستفادة من مئات المراجع العلمية في اتخاذ القرار السريري.
                    </p>
                  </div>
                </div>

                {/* 5. المسار المقترح */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-teal-500" /> المسار المقترح لطالب طب الأسنان
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">1</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">إتقان التشريح وعلم الأنسجة.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">2</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">دراسة طب الفم وعلم الأمراض.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">3</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">تعلم الأشعة السنية.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">4</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">التدرّب على علاج الجذور والترميمات.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">5</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">دراسة أمراض اللثة وجراحة الفم.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">6</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">تعلم طب الأسنان الرقمي وCAD/CAM.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">7</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">متابعة أحدث الأبحاث عبر PubMed وJADA.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">8</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">الالتحاق بدورات ADA وFDI العالمية.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">9</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">بناء ملف علمي يحتوي على الأبحاث والشهادات.</p>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-center">
                       <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xs shrink-0">10</div>
                       <p className="text-sm font-medium text-slate-700 dark:text-slate-300">التخصص لاحقاً في أحد الفروع الدقيقة.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Nursing Modal */}
      {activeModal === 'nursing' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[120] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-emerald-50 dark:bg-emerald-900/10">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <HeartPulse className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-emerald-600 dark:text-emerald-400 leading-snug px-8 mb-2" dir="rtl">
                تخصص التمريض (Nursing)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                 يُعد التمريض من أهم التخصصات الصحية في العالم، ويجمع بين العلوم الطبية والمهارات السريرية والتواصل الإنساني. يعمل الممرضون في المستشفيات، والعيادات، والطوارئ، والعناية المركزة، والصحة المجتمعية، والتعليم والبحث العلمي.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-8 max-w-5xl mx-auto w-full">
                
                {/* 1. التخصصات الرئيسية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-500" /> ما الذي يدرسه طالب التمريض؟
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">يشمل التمريض مجموعة واسعة من العلوم:</p>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                     {[
                        { title: "التشريح", desc: "Anatomy" },
                        { title: "وظائف الأعضاء", desc: "Physiology" },
                        { title: "علم الأمراض", desc: "Pathology" },
                        { title: "علم الأدوية", desc: "Pharmacology" },
                        { title: "أساسيات التمريض", desc: "Fundamentals of Nursing" },
                        { title: "تمريض البالغين", desc: "Medical-Surgical Nursing" },
                        { title: "تمريض الأطفال", desc: "Pediatric Nursing" },
                        { title: "تمريض النساء والتوليد", desc: "Obstetric Nursing" },
                        { title: "تمريض الصحة النفسية", desc: "Psychiatric Nursing" },
                        { title: "العناية المركزة والطوارئ", desc: "Critical Care & Emergency" },
                        { title: "البحث العلمي والإحصاء الحيوي", desc: "Research & Biostatistics" },
                        { title: "أخلاقيات المهنة", desc: "Nursing Ethics" },
                     ].map((spec, i) => (
                       <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h4 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">{spec.title}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium" dir="ltr">{spec.desc}</p>
                       </div>
                     ))}
                  </div>
                </div>

                {/* 2. الكتب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-500" /> أفضل الكتب والمكتبات العالمية للتمريض
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-bold text-emerald-700 dark:text-emerald-300 mb-3 block">كتب أساسيات وعلم الأدوية والتمريض السريري</h4>
                      <div className="grid gap-3 md:grid-cols-3">
                         <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">أساسيات التمريض</h5>
                            <ul className="text-sm font-medium text-emerald-600 dark:text-emerald-400 space-y-1" dir="ltr">
                              <li>• Fundamentals of Nursing</li>
                              <li>• Nursing Fundamentals (OER)</li>
                              <li>• Nursing Skills</li>
                            </ul>
                         </div>
                         <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">علم الأدوية</h5>
                            <ul className="text-sm font-medium text-emerald-600 dark:text-emerald-400 space-y-1" dir="ltr">
                              <li>• Nursing Pharmacology</li>
                              <li>• Pharmacology for Nurses</li>
                              <li>• Davis's Drug Guide for Nurses</li>
                            </ul>
                         </div>
                         <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">التمريض السريري</h5>
                            <ul className="text-sm font-medium text-emerald-600 dark:text-emerald-400 space-y-1" dir="ltr">
                              <li>• Medical-Surgical Nursing</li>
                              <li>• Maternal-Newborn Nursing</li>
                              <li>• Pediatric Nursing</li>
                              <li>• Psychiatric-Mental Health</li>
                            </ul>
                         </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-emerald-700 dark:text-emerald-300 mb-3 block">أفضل المكتبات المجانية</h4>
                      <div className="grid gap-3 md:grid-cols-3">
                         <a href="https://www.ncbi.nlm.nih.gov/books/" target="_blank" rel="noreferrer" className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition block">
                            <h5 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">NCBI Bookshelf</h5>
                            <p className="text-sm text-slate-600 dark:text-slate-400">مكتبة طبية ضخمة تضم عشرات الكتب المجانية.</p>
                         </a>
                         <a href="https://openstax.org/" target="_blank" rel="noreferrer" className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition block">
                            <h5 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">OpenStax Nursing</h5>
                            <p className="text-sm text-slate-600 dark:text-slate-400">كتب جامعية مجانية بالكامل وقابلة للتحميل PDF.</p>
                         </a>
                         <a href="https://open.umn.edu/opentextbooks" target="_blank" rel="noreferrer" className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition block">
                            <h5 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">Open Textbook Library</h5>
                            <p className="text-sm text-slate-600 dark:text-slate-400">مكتبة تتضمن العديد من مراجع التمريض.</p>
                         </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. الجامعات والمنظمات */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-emerald-500" /> أفضل الجامعات العالمية
                    </h3>
                    <div className="space-y-4">
                      <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                        <a href="https://nursing.jhu.edu/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Johns Hopkins School of Nursing</a>
                        <a href="https://www.nursing.upenn.edu/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Univ. of Pennsylvania School of Nursing</a>
                        <a href="https://www.kcl.ac.uk/nursing" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• King's College London Faculty of Nursing</a>
                        <a href="https://bloomberg.nursing.utoronto.ca/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• University of Toronto Faculty of Nursing</a>
                        <a href="https://nursing.yale.edu/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Yale School of Nursing</a>
                        <a href="https://nursing.duke.edu/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Duke University School of Nursing</a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-emerald-500" /> أهم الجمعيات والمنظمات العالمية
                    </h3>
                    <div className="space-y-4">
                      <a href="https://www.icn.ch/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition">
                        <h4 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">ICN</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">المجلس الدولي للممرضين (International Council of Nurses).</p>
                      </a>
                      <a href="https://www.nursingworld.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition">
                        <h4 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">ANA</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">الجمعية الأمريكية للتمريض (American Nurses Association).</p>
                      </a>
                      <a href="https://www.aacn.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition">
                        <h4 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">AACN</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">متخصصة في العناية المركزة (American Association of Critical-Care Nurses).</p>
                      </a>
                      <a href="https://www.sigmanursing.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition">
                        <h4 className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">Sigma Nursing / RCN</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">الكلية الملكية ببريطانيا ومنظمة سيجما للبحث والتعليم.</p>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 4. منصات الكورسات، المجلات، وقواعد البيانات */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-emerald-500" /> التعليم المستمر والمصادر
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">مواقع تعليمية وكورسات</h4>
                      <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                        <a href="https://www.coursera.org/search?query=nursing" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Coursera / edX Courses</a>
                        <a href="https://www.futurelearn.com/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• FutureLearn / OpenLearn</a>
                        <a href="https://www.medscape.com/nurses" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Medscape Nursing</a>
                        <a href="https://nurseslabs.com/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• NurseLabs</a>
                        <a href="https://www.registerednursern.com/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• RegisteredNurseRN</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">قواعد البيانات والأبحاث</h4>
                      <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                        <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• PubMed / Google Scholar</a>
                        <a href="https://www.cochranelibrary.com/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Cochrane Library</a>
                        <a href="https://doaj.org/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• DOAJ</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2">المجلات العلمية للتمريض</h4>
                      <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                         <a href="https://onlinelibrary.wiley.com/journal/13652648" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Journal of Advanced Nursing</a>
                         <a href="https://www.journals.elsevier.com/international-journal-of-nursing-studies" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Int. Journal of Nursing Studies</a>
                         <a href="https://bmcnurs.biomedcentral.com/" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• BMC Nursing</a>
                         <a href="https://www.journals.elsevier.com/nurse-education-today" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition">• Nurse Education Today</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. التخصصات والمسار */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Stethoscope className="w-5 h-5 text-emerald-500" /> التخصصات الدقيقة في التمريض
                    </h3>
                    <div className="flex flex-wrap gap-2">
                       {["الطوارئ", "العناية المركزة", "التخدير", "الأورام", "القلب", "الكلى", "الأطفال", "حديثي الولادة", "النساء والتوليد", "النفسي", "الصحة العامة", "الأسرة", "العسكري", "الشيخوخة", "العمليات الجراحية"].map((spec, i) => (
                         <span key={i} className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-emerald-700 dark:text-emerald-400">
                           {spec}
                         </span>
                       ))}
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-emerald-500" /> خطة احترافية لتصبح ممرضًا متميزًا
                    </h3>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                      <li>إتقان التشريح ووظائف الأعضاء.</li>
                      <li>دراسة أساسيات التمريض والمهارات السريرية.</li>
                      <li>تعلم قراءة التحاليل الطبية وإتقان حساب جرعات الأدوية.</li>
                      <li>تعلم الإنعاش القلبي الرئوي (BLS/ACLS).</li>
                      <li>تطوير اللغة الإنجليزية الطبية.</li>
                      <li>قراءة الأبحاث الحديثة أسبوعيًا.</li>
                      <li>التدريب السريري المستمر.</li>
                      <li>الحصول على شهادات تخصصية وبناء ملف مهني.</li>
                    </ol>
                  </div>
                </div>

              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Pharmacy Modal */}
      {activeModal === 'pharmacy' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[120] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-amber-50 dark:bg-amber-900/10">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Pill className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-amber-600 dark:text-amber-400 leading-snug px-8 mb-2" dir="rtl">
                تخصص الصيدلة (Pharmacy)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                تخصص الصيدلة من أهم التخصصات الصحية، ويجمع بين العلوم الطبية والكيميائية والبيولوجية لتطوير الأدوية وتحضيرها وضمان استخدامها الآمن والفعال. يعمل الصيدلي في المستشفيات والصيدليات والمختبرات وشركات الأدوية ومراكز الأبحاث والهيئات التنظيمية. كما يشهد المجال تطوراً كبيراً مع الذكاء الاصطناعي والصيدلة السريرية والعلاج الدقيق.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-8 max-w-5xl mx-auto w-full">
                
                {/* 1. المسارات الرئيسية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <FlaskConical className="w-5 h-5 text-amber-500" /> أولاً: المسارات الرئيسية في الصيدلة
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                     {[
                        { title: "الصيدلة السريرية", desc: "Clinical Pharmacy", details: "متابعة العلاج الدوائي للمرضى. تقييم التداخلات الدوائية. المشاركة مع الفريق الطبي." },
                        { title: "علم الأدوية", desc: "Pharmacology", details: "دراسة تأثير الأدوية على الجسم." },
                        { title: "الصيدلة الصناعية", desc: "Industrial Pharmacy", details: "تصنيع الأدوية. مراقبة الجودة. تطوير المستحضرات." },
                        { title: "الكيمياء الدوائية", desc: "Medicinal Chemistry", details: "تصميم واكتشاف الأدوية الجديدة." },
                        { title: "الصيدلة الحيوية والحركية", desc: "Biopharmaceutics & PK", details: "امتصاص وتوزيع واستقلاب وإطراح الأدوية." },
                        { title: "الصيدلة النووية", desc: "Nuclear Pharmacy", details: "تحضير المواد المشعة للاستخدام الطبي." },
                        { title: "الاستخدام الرشيد", desc: "Rational Use", details: "تقييم واختيار الأدوية." },
                        { title: "اليقظة الدوائية", desc: "Pharmacovigilance", details: "متابعة الآثار الجانبية للأدوية." },
                        { title: "الصيدلة المجتمعية", desc: "Community Pharmacy", details: "تقديم الرعاية في صيدليات المجتمع." },
                        { title: "التكنولوجيا الحيوية", desc: "Biotechnology", details: "الأدوية البيولوجية والجينية والتكنولوجيا الدوائية." },
                     ].map((spec, i) => (
                       <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1">{spec.title}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-500 mb-2 font-mono" dir="ltr">{spec.desc}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{spec.details}</p>
                       </div>
                     ))}
                  </div>
                </div>

                {/* 2. الكتب */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-500" /> الكتب الأساسية والمكتبات المجانية
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                       <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">الكيمياء الدوائية وعلم الأدوية</h5>
                          <ul className="text-sm font-medium text-amber-600 dark:text-amber-400 space-y-1" dir="ltr">
                            <li>• An Introduction to Medicinal Chemistry (Patrick)</li>
                            <li>• Foye's Principles of Medicinal Chemistry</li>
                            <li>• Katzung Basic &amp; Clinical Pharmacology</li>
                            <li>• Rang &amp; Dale's Pharmacology</li>
                          </ul>
                       </div>
                       <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">الصيدلة الصناعية والحركية</h5>
                          <ul className="text-sm font-medium text-amber-600 dark:text-amber-400 space-y-1" dir="ltr">
                            <li>• Remington: The Science and Practice of Pharmacy</li>
                            <li>• Applied Biopharmaceutics &amp; Pharmacokinetics</li>
                          </ul>
                       </div>
                       <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2">العلاجيات والمراجع الدوائية</h5>
                          <ul className="text-sm font-medium text-amber-600 dark:text-amber-400 space-y-1" dir="ltr">
                            <li>• DiPiro Pharmacotherapy</li>
                            <li>• Martindale: The Complete Drug Reference</li>
                            <li>• AHFS Drug Information</li>
                          </ul>
                       </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-amber-700 dark:text-amber-300 mb-3 block">مكتبات الكتب المجانية القانونية</h4>
                      <div className="grid gap-3 md:grid-cols-3">
                         <a href="https://open.umn.edu/opentextbooks" target="_blank" rel="noreferrer" className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition block">
                            <h5 className="font-bold text-amber-600 dark:text-amber-400 mb-1">Open Textbook Library</h5>
                         </a>
                         <a href="https://nap.nationalacademies.org/" target="_blank" rel="noreferrer" className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition block">
                            <h5 className="font-bold text-amber-600 dark:text-amber-400 mb-1">National Academies Press</h5>
                         </a>
                         <a href="https://www.ncbi.nlm.nih.gov/books/" target="_blank" rel="noreferrer" className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition block">
                            <h5 className="font-bold text-amber-600 dark:text-amber-400 mb-1">NCBI Bookshelf</h5>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">تحتوي على آلاف الكتب الطبية المجانية.</p>
                         </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. الجامعات والمنظمات */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-amber-500" /> أفضل الجامعات العالمية
                    </h3>
                    <div className="space-y-4">
                      <div className="flex flex-col gap-2 text-sm font-medium" dir="ltr">
                        <a href="https://wyss.harvard.edu/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Harvard University (الولايات المتحدة)</a>
                        <a href="https://www.ucl.ac.uk/pharmacy/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• University College London (المملكة المتحدة)</a>
                        <a href="https://www.monash.edu/pharm" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Monash University (أستراليا)</a>
                        <a href="https://pharmacy.ucsf.edu/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Univ. of California San Francisco (الولايات المتحدة)</a>
                        <a href="https://pharmacy.unc.edu/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• University of North Carolina (الولايات المتحدة)</a>
                        <a href="https://www.kcl.ac.uk/pharmacy" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• King's College London (المملكة المتحدة)</a>
                        <a href="https://pharmacy.umich.edu/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• University of Michigan (الولايات المتحدة)</a>
                        <a href="https://pharmacy.utoronto.ca/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• University of Toronto (كندا)</a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-amber-500" /> أهم الجمعيات والمنظمات العالمية
                    </h3>
                    <div className="space-y-4">
                      <a href="https://www.fip.org/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition">
                        <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1">FIP</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">الاتحاد الدولي للصيدلة، يمثل 5.5 مليون صيدلي حول العالم.</p>
                      </a>
                      <a href="https://www.ipsf.org/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition">
                        <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1">IPSF</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">منظمة دولية لطلاب الصيدلة (أكثر من 600 ألف طالب).</p>
                      </a>
                      <a href="https://www.pharmacist.com/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition">
                        <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1">APhA</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">الجمعية الأمريكية للصيادلة (توفر شهادات مهنية).</p>
                      </a>
                      <a href="https://www.ashp.org/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition">
                        <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1">ASHP &amp; ACCP</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">مرجع عالمي للصيدلة السريرية وصيدلة المستشفيات.</p>
                      </a>
                      <a href="https://www.bpsweb.org/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition">
                        <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-1">BPS</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">هيئة الشهادات التخصصية للصيادلة.</p>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 4. منصات الكورسات، المجلات، وقواعد البيانات */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-amber-500" /> المعلومات والمجلات وقواعد البيانات
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-amber-700 dark:text-amber-300 mb-2">تعليم ومواقع</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://www.medscape.com/pharmacists" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Medscape Pharmacy</a>
                        <a href="https://www.drugs.com/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Drugs.com / RxList</a>
                        <a href="https://dailymed.nlm.nih.gov/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• DailyMed (FDA)</a>
                        <a href="https://go.drugbank.com/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• DrugBank</a>
                        <a href="https://www.micromedexsolutions.com/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Micromedex</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-amber-700 dark:text-amber-300 mb-2">قواعد بحث</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• PubMed / PMC</a>
                        <a href="https://scholar.google.com/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Google Scholar</a>
                        <a href="https://doaj.org/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• DOAJ</a>
                        <a href="https://www.cochranelibrary.com/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Cochrane Library</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-amber-700 dark:text-amber-300 mb-2">المجلات العلمية</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                         <a href="https://www.thelancet.com/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• The Lancet</a>
                         <a href="https://www.bmj.com/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• BMJ</a>
                         <a href="https://www.nejm.org/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• NEJM</a>
                         <a href="https://onlinelibrary.wiley.com/journal/13652710" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• JCPT</a>
                         <a href="https://academic.oup.com/ajhp" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• AJHP</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-amber-700 dark:text-amber-300 mb-2">كورسات وتدريب</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                         <a href="https://onlinelearning.hms.harvard.edu/" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Harvard Medical Online</a>
                         <a href="https://www.coursera.org/search?query=pharmacy" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• Coursera Pharmacy courses</a>
                         <a href="https://www.edx.org/search?q=pharmacy" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• edX Courses</a>
                         <a href="https://www.futurelearn.com/subjects/healthcare-and-medicine-courses/pharmacy" target="_blank" rel="noreferrer" className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 hover:underline transition">• FutureLearn</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. المهارات والمسار المقترح */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Microscope className="w-5 h-5 text-amber-500" /> مهارات يجب إتقانها
                    </h3>
                    <div className="flex flex-wrap gap-2">
                       {["علم الأدوية Pharmacology", "الكيمياء الدوائية Medicinal Chemistry", "قراءة الأبحاث العلمية", "الإحصاء الحيوي", "الطب المبني على الدليل", "الصيدلة السريرية", "الحاسوب والذكاء الاصطناعي الطبي", "التواصل مع المرضى", "كتابة التقارير العلمية"].map((spec, i) => (
                         <span key={i} className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-amber-700 dark:text-amber-400">
                           {spec}
                         </span>
                       ))}
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-amber-500" /> الخطة الذهبية لطالب الصيدلة
                    </h3>
                    <div className="space-y-3 relative text-sm font-medium text-slate-700 dark:text-slate-300 mt-2">
                       <div className="flex gap-4">
                         <div className="w-16 shrink-0 font-bold text-amber-600 dark:text-amber-400">السنة 1:</div>
                         <div>الكيمياء العامة والعضوية، التشريح والفسيولوجيا.</div>
                       </div>
                       <div className="flex gap-4">
                         <div className="w-16 shrink-0 font-bold text-amber-600 dark:text-amber-400">السنة 2:</div>
                         <div>الكيمياء الدوائية، علم الأحياء الدقيقة.</div>
                       </div>
                       <div className="flex gap-4">
                         <div className="w-16 shrink-0 font-bold text-amber-600 dark:text-amber-400">السنة 3:</div>
                         <div>علم الأدوية، التكنولوجيا الصيدلانية.</div>
                       </div>
                       <div className="flex gap-4">
                         <div className="w-16 shrink-0 font-bold text-amber-600 dark:text-amber-400">السنة 4:</div>
                         <div>الصيدلة السريرية، العلاجيات.</div>
                       </div>
                       <div className="flex gap-4">
                         <div className="w-16 shrink-0 font-bold text-amber-600 dark:text-amber-400">السنة 5:</div>
                         <div>التدريب السريري، البحث العلمي، الشهادات.</div>
                       </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Pediatrics Modal */}
      {activeModal === 'pediatrics' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[120] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-sky-50 dark:bg-sky-900/10">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <Baby className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-sky-600 dark:text-sky-400 leading-snug px-8 mb-2" dir="rtl">
                طب الأطفال (Pediatrics)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                طب الأطفال هو الفرع الطبي المختص برعاية الأطفال منذ الولادة وحتى نهاية مرحلة المراهقة، ويشمل الوقاية والتشخيص والعلاج والتأهيل ومتابعة النمو والتطور الجسدي والنفسي للأطفال.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-8 max-w-5xl mx-auto w-full">
                
                {/* 1. التخصصات الفرعية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-sky-500" /> التخصصات الفرعية في طب الأطفال
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                     {[
                        { title: "حديثو الولادة", en: "Neonatology" },
                        { title: "العناية المركزة", en: "Pediatric Critical Care" },
                        { title: "أمراض القلب", en: "Cardiology" },
                        { title: "الدم والأورام", en: "Hematology & Oncology" },
                        { title: "الغدد والسكري", en: "Endocrinology" },
                        { title: "الجهاز الهضمي", en: "Gastroenterology" },
                        { title: "الأمراض المعدية", en: "Infectious Diseases" },
                        { title: "الكلى والمسالك", en: "Nephrology" },
                        { title: "الرئة والحساسية", en: "Pulmonology" },
                        { title: "طب الأعصاب", en: "Neurology" },
                        { title: "الطب النفسي", en: "Psychiatry" },
                        { title: "الطوارئ", en: "Emergency" },
                        { title: "الروماتيزم", en: "Rheumatology" },
                        { title: "الجراحة", en: "Surgery" },
                        { title: "النمو والتطور", en: "Developmental" },
                        { title: "طب المراهقين", en: "Adolescent Medicine" },
                        { title: "الوراثة", en: "Genetics" },
                        { title: "إعادة التأهيل", en: "Rehabilitation" },
                     ].map((spec, i) => (
                       <div key={i} className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col text-sm border-r-4 border-r-sky-400">
                          <span className="font-bold text-slate-800 dark:text-slate-200">{spec.title}</span>
                          <span className="text-slate-500 font-mono text-xs mt-1" dir="ltr">{spec.en}</span>
                       </div>
                     ))}
                  </div>
                </div>

                {/* 2. الكتب والبروتوكولات */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-sky-500" /> أفضل الكتب والمراجع والأدلة العالمية
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                       <div className="p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h4 className="text-lg font-bold text-sky-700 dark:text-sky-300 mb-3 border-b border-slate-100 dark:border-slate-700 pb-2">الكتب الأساسية (المكتبة الذهبية)</h4>
                          <ul className="text-sm font-medium text-slate-700 dark:text-slate-300 space-y-3">
                            <li><strong className="text-sky-600 dark:text-sky-400 font-bold block mb-1">Nelson Textbook of Pediatrics</strong> مرجع طب الأطفال الأشهر عالمياً.</li>
                            <li><strong className="text-sky-600 dark:text-sky-400 font-bold block mb-1">The Harriet Lane Handbook</strong> دليل عملي ومهم للأطباء المقيمين.</li>
                            <li><strong className="text-sky-600 dark:text-sky-400 font-bold block mb-1">Red Book</strong> المرجع الأهم للأمراض المعدية عند الأطفال.</li>
                            <li><strong className="text-sky-600 dark:text-sky-400 font-bold block mb-1">Rudolph's Pediatrics</strong> مرجع متقدم يغطي معظم فروع طب الأطفال.</li>
                            <li><strong className="text-sky-600 dark:text-sky-400 font-bold block mb-1">AAP Textbook of Pediatric Care</strong> مرجع رسمي من (AAP).</li>
                          </ul>
                       </div>

                       <div className="p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h4 className="text-lg font-bold text-sky-700 dark:text-sky-300 mb-3 border-b border-slate-100 dark:border-slate-700 pb-2">أهم الأدلة والمواقع السريرية</h4>
                          <ul className="text-sm font-medium text-slate-700 dark:text-slate-300 space-y-3">
                            <li>
                               <a href="https://brightfutures.aap.org/" target="_blank" rel="noreferrer" className="text-sky-600 hover:text-sky-800 dark:hover:text-sky-300 transition block mb-1 font-bold">Bright Futures</a>
                               مرجع أساسي لمتابعة النمو والتطور واللقاحات والفحوصات من الولادة حتى عمر 21 سنة.
                            </li>
                            <li>
                               <a href="https://pediatriccare.solutions.aap.org/" target="_blank" rel="noreferrer" className="text-sky-600 hover:text-sky-800 dark:hover:text-sky-300 transition block mb-1 font-bold">Pediatric Care Online</a>
                               قاعدة بيانات سريرية تحتوي على مواضيع محدثة باستمرار.
                            </li>
                            <li>
                               <a href="https://www.openpediatrics.org/" target="_blank" rel="noreferrer" className="text-sky-600 hover:text-sky-800 dark:hover:text-sky-300 transition block mb-1 font-bold">OPENPediatrics</a>
                               منصة مجانية (تحتوي على محاضرات، محاكيات، وبودكاست) معتمدة عالمياً.
                            </li>
                          </ul>
                       </div>
                    </div>
                  </div>
                </div>

                {/* 3. الجامعات والمنظمات */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-sky-500" /> أفضل الجامعات عالمياً لدراسة طب الأطفال
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">الولايات المتحدة</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                          <a href="https://hms.harvard.edu/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Harvard Medical School</a>
                          <a href="https://www.hopkinsmedicine.org/som/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Johns Hopkins School of Medicine</a>
                          <a href="https://med.stanford.edu/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Stanford School of Medicine</a>
                          <a href="https://www.med.upenn.edu/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Univ. of Pennsylvania Perelman School</a>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">المملكة المتحدة وكندا</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                          <a href="https://www.medsci.ox.ac.uk/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Univ. of Oxford Medical School</a>
                          <a href="https://www.medschl.cam.ac.uk/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Univ. of Cambridge School of Clinical Med</a>
                          <a href="https://www.ucl.ac.uk/medical-school/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• UCL Medical School</a>
                          <a href="https://temertymedicine.utoronto.ca/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Univ. of Toronto Faculty of Medicine</a>
                          <a href="https://www.mcgill.ca/medhealthsci/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• McGill Univ. Faculty of Medicine</a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-sky-500" /> أهم الجمعيات والمنظمات العالمية
                    </h3>
                    <div className="space-y-4">
                      <a href="https://www.aap.org/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-300 transition">
                        <h4 className="font-bold text-sky-600 dark:text-sky-400 mb-1">AAP</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">الأكاديمية الأمريكية لطب الأطفال، أكبر منظمة متخصصة في طب الأطفال عالمياً.</p>
                      </a>
                      <a href="https://www.eapaediatrics.eu/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-300 transition">
                        <h4 className="font-bold text-sky-600 dark:text-sky-400 mb-1">EAP</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">الجمعية الأوروبية لطب الأطفال (European Academy of Paediatrics).</p>
                      </a>
                      <a href="https://ipa-world.org/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-300 transition">
                        <h4 className="font-bold text-sky-600 dark:text-sky-400 mb-1">IPA</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">الجمعية الدولية لطب الأطفال (International Pediatric Association).</p>
                      </a>
                      <a href="https://www.who.int/" target="_blank" rel="noreferrer" className="block p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-300 transition">
                        <h4 className="font-bold text-sky-600 dark:text-sky-400 mb-1">WHO &amp; UNICEF</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">منظمة الصحة العالمية ومنظمة الأمم المتحدة للطفولة.</p>
                      </a>
                    </div>
                  </div>
                </div>

                {/* 4. المجلات، قواعد البيانات، والأطالس */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-sky-500" /> المصادر الرقمية والأبحاث
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-sky-700 dark:text-sky-300 mb-2">أهم المجلات العلمية</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://publications.aap.org/pediatrics" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Pediatrics</a>
                        <a href="https://www.nature.com/pr/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Pediatric Research</a>
                        <a href="https://www.jpeds.com/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Journal of Pediatrics</a>
                        <a href="https://adc.bmj.com/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Archives of Disease in Childhood</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-sky-700 dark:text-sky-300 mb-2">قواعد البيانات للأبحاث</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• PubMed / PMC</a>
                        <a href="https://scholar.google.com/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Google Scholar</a>
                        <a href="https://www.cochranelibrary.com/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Cochrane Library</a>
                        <a href="https://doaj.org/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• DOAJ</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-sky-700 dark:text-sky-300 mb-2">أطالس وصور تعليمية</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://radiopaedia.org/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• Radiopaedia</a>
                        <a href="https://medpix.nlm.nih.gov/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• MedPix</a>
                        <a href="https://anatomyzone.com/" target="_blank" rel="noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline transition">• AnatomyZone</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. الخطة الدراسية */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-sky-500" /> خطة دراسة مقترحة لطالب طب الأطفال
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-5 text-sm font-medium text-slate-700 dark:text-slate-300">
                     <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="font-bold text-sky-600 dark:text-sky-400 mb-2 pb-1 border-b border-slate-100 dark:border-slate-700">السنة الأولى</div>
                        <ul className="list-disc list-inside space-y-1 text-xs">
                          <li>نمو وتطور الطفل</li>
                          <li>اللقاحات</li>
                          <li>حديثو الولادة</li>
                        </ul>
                     </div>
                     <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="font-bold text-sky-600 dark:text-sky-400 mb-2 pb-1 border-b border-slate-100 dark:border-slate-700">السنة الثانية</div>
                        <ul className="list-disc list-inside space-y-1 text-xs">
                          <li>الجهاز التنفسي</li>
                          <li>الجهاز الهضمي</li>
                          <li>الأمراض المعدية</li>
                        </ul>
                     </div>
                     <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="font-bold text-sky-600 dark:text-sky-400 mb-2 pb-1 border-b border-slate-100 dark:border-slate-700">السنة الثالثة</div>
                        <ul className="list-disc list-inside space-y-1 text-xs">
                          <li>القلب</li>
                          <li>الكلى</li>
                          <li>الغدد الصماء</li>
                        </ul>
                     </div>
                     <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="font-bold text-sky-600 dark:text-sky-400 mb-2 pb-1 border-b border-slate-100 dark:border-slate-700">السنة الرابعة</div>
                        <ul className="list-disc list-inside space-y-1 text-xs">
                          <li>الأعصاب</li>
                          <li>الطوارئ</li>
                          <li>العناية المركزة</li>
                        </ul>
                     </div>
                     <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <div className="font-bold text-sky-600 dark:text-sky-400 mb-2 pb-1 border-b border-slate-100 dark:border-slate-700">السنة الخامسة</div>
                        <ul className="list-disc list-inside space-y-1 text-xs">
                          <li>مراجعة Nelson</li>
                          <li>حل أسئلة البورد</li>
                          <li>قراءة الأبحاث</li>
                        </ul>
                     </div>
                  </div>
                </div>

              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Applied Medical Sciences Modal */}
      {activeModal === 'appliedSciences' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[120] bg-white dark:bg-slate-900 flex flex-col overflow-hidden"
        >
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col overflow-hidden md:border-x border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div className="flex flex-col items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800 relative bg-indigo-50 dark:bg-indigo-900/10">
              <button onClick={() => setActiveModal('higherStudies')} className="absolute right-6 top-6 p-2 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-full flex items-center gap-2 font-bold bg-transparent border-none cursor-pointer">
                <ArrowRight className="w-5 h-5" /> العودة
              </button>

              <button onClick={closeModals} className="absolute left-6 top-6 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-full bg-transparent border-none cursor-pointer">
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                 <TestTubes className="w-8 h-8" />
              </div>
              
              <h2 className="text-xl md:text-2xl font-bold text-center text-indigo-600 dark:text-indigo-400 leading-snug px-8 mb-2" dir="rtl">
                تخصص العلوم الطبية التطبيقية (Applied Medical Sciences)
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 text-center max-w-3xl font-medium" dir="rtl">
                تخصص العلوم الطبية التطبيقية من أهم التخصصات الصحية الحديثة، ويشمل العديد من الفروع تُعد جزءًا أساسيًا من منظومة الرعاية الصحية الحديثة.
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar text-right space-y-8" dir="rtl">
              
              <div className="space-y-8 max-w-5xl mx-auto w-full">
                
                {/* 1. الفروع */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-indigo-500" /> فروع التخصص
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                     {[
                        { title: "المختبرات الطبية", en: "Medical Laboratory Sciences" },
                        { title: "الأشعة والتصوير الطبي", en: "Radiologic Sciences" },
                        { title: "العلاج التنفسي", en: "Respiratory Therapy" },
                        { title: "العلاج الطبيعي", en: "Physical Therapy" },
                        { title: "التغذية السريرية", en: "Clinical Nutrition" },
                        { title: "البصريات", en: "Optometry" },
                        { title: "تقنية القلب", en: "Cardiovascular Technology" },
                        { title: "الأطراف الصناعية والأجهزة التعويضية", en: "" },
                        { title: "السمع والنطق", en: "" },
                        { title: "المعلوماتية الصحية", en: "" },
                     ].map((spec, i) => (
                       <div key={i} className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col text-sm border-r-4 border-r-indigo-400 hover:border-indigo-500 transition-colors">
                          <span className="font-bold text-slate-800 dark:text-slate-200">{spec.title}</span>
                          {spec.en && <span className="text-slate-500 font-mono text-xs mt-1" dir="ltr">{spec.en}</span>}
                       </div>
                     ))}
                  </div>
                </div>

                {/* 2. أفضل الجامعات */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-indigo-500" /> أفضل الجامعات العالمية
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2 border-b border-slate-100 dark:border-slate-700 pb-2">الولايات المتحدة</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                           <a href="https://hms.harvard.edu/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Harvard University</a>
                           <a href="https://www.hopkinsmedicine.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Johns Hopkins Univ.</a>
                           <a href="https://med.stanford.edu/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Stanford University</a>
                           <a href="https://med.umich.edu/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• University of Michigan</a>
                           <a href="https://www.ucsf.edu/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• UCSF</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2 border-b border-slate-100 dark:border-slate-700 pb-2">المملكة المتحدة</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                           <a href="https://www.ox.ac.uk/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• University of Oxford</a>
                           <a href="https://www.cam.ac.uk/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Univ. of Cambridge</a>
                           <a href="https://www.kcl.ac.uk/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• King's College London</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2 border-b border-slate-100 dark:border-slate-700 pb-2">كندا</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                           <a href="https://www.utoronto.ca/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• University of Toronto</a>
                           <a href="https://www.ubc.ca/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• UBC</a>
                        </div>
                     </div>
                     <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2 border-b border-slate-100 dark:border-slate-700 pb-2">أستراليا</h4>
                        <div className="flex flex-col gap-1 text-sm font-medium" dir="ltr">
                           <a href="https://www.sydney.edu.au/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• University of Sydney</a>
                           <a href="https://www.unimelb.edu.au/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• University of Melbourne</a>
                        </div>
                     </div>
                  </div>
                </div>

                {/* 3. الجمعيات والمنظمات والاعتماد */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-indigo-500" /> أهم الجمعيات والمنظمات العالمية
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">المختبرات الطبية</h4>
                        <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                           <a href="https://ascls.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• ASCLS (American Society for Clinical Lab Science)</a>
                           <a href="https://www.ascp.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• ASCP (American Society for Clinical Pathology)</a>
                           <a href="https://www.myadlm.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• ADLM (Assoc. for Diagnostics & Lab Medicine)</a>
                           <a href="https://asm.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• ASM (American Society for Microbiology)</a>
                           <a href="https://www.aabb.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• AABB (Association for Blood and Biotherapies)</a>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">الأشعة والتصوير الطبي</h4>
                        <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                           <a href="https://www.rsna.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• RSNA (Radiological Society of North America)</a>
                           <a href="https://www.acr.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• ACR (American College of Radiology)</a>
                           <a href="https://www.sirweb.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• SIR (Society of Interventional Radiology)</a>
                           <a href="https://www.aur.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• AUR (Association of University Radiologists)</a>
                           <a href="https://www.theabr.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• ABR (American Board of Radiology)</a>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">العلاج التنفسي</h4>
                        <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                           <a href="https://www.aarc.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• AARC (American Assoc. for Respiratory Care)</a>
                           <a href="https://www.nbrc.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• NBRC (National Board for Respiratory Care)</a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                      <Scale className="w-5 h-5 text-indigo-500" /> هيئات الاعتماد الأكاديمي
                    </h3>
                    <div className="space-y-4">
                      <a href="https://naacls.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-300 transition">
                         <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">NAACLS</h4>
                         <p className="text-sm text-slate-600 dark:text-slate-400">الجهة الدولية الأشهر لاعتماد برامج المختبرات الطبية.</p>
                      </a>
                      <a href="https://www.jrcert.org/" target="_blank" rel="noreferrer" className="block p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-300 transition">
                         <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">JRCERT</h4>
                         <p className="text-sm text-slate-600 dark:text-slate-400">الهيئة المرجعية لاعتماد برامج علوم الأشعة والتصوير الطبي.</p>
                      </a>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2 mt-6">
                      <BookOpen className="w-5 h-5 text-indigo-500" /> أهم الكتب الأساسية
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">التشريح والفسيولوجيا</h4>
                        <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                           <span>• Gray's Anatomy for Students / Clinically Oriented Anatomy</span>
                           <span>• Netter's Atlas of Human Anatomy / Visible Body</span>
                           <span>• Guyton and Hall Textbook of Medical Physiology / BRS</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">علم الأمراض والأحياء الدقيقة</h4>
                        <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                           <span>• Robbins Basic Pathology / Pathologic Basis of Disease</span>
                           <span>• Jawetz Medical Microbiology / Murray</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. المصادر الرقمية والمهارات */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-indigo-500" /> المصادر الرقمية للمهارات
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">أهم المكتبات المجانية</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• PubMed / PMC</a>
                        <a href="https://scholar.google.com/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Google Scholar</a>
                        <a href="https://doaj.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• DOAJ</a>
                        <a href="https://www.cochranelibrary.com/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Cochrane Library</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">كورسات مجانية</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://online-learning.harvard.edu/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Harvard Online</a>
                        <a href="https://online.stanford.edu/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Stanford Online</a>
                        <a href="https://ocw.mit.edu/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• MIT OpenCourseWare</a>
                        <a href="https://www.coursera.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Coursera / Johns Hopkins</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">المجلات الموصى بها</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://www.thelancet.com/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• The Lancet</a>
                        <a href="https://www.bmj.com/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• BMJ</a>
                        <a href="https://jamanetwork.com/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• JAMA Network</a>
                        <a href="https://www.nature.com/nm/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Nature Medicine / NEJM</a>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-2">مواقع ومراجع هامة</h4>
                      <div className="flex flex-col gap-1 text-xs font-medium" dir="ltr">
                        <a href="https://radiopaedia.org/" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• Radiopaedia (للأشعة)</a>
                        <a href="https://www.who.int/academy" target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• WHO Academy</a>
                        <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:underline transition">• ASCP, ASCLS, RSNA</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. المهارات المكتسبة */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
                    <Microscope className="w-5 h-5 text-indigo-500" /> مهارات يجب أن يكتسبها الطالب
                  </h3>
                  <div className="flex flex-wrap gap-2">
                     <span className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400">قراءة وتحليل الأبحاث</span>
                     <span className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400">الإحصاء الحيوي</span>
                     <span className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400">الطب المبني على الدليل</span>
                     <span className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400">الذكاء الاصطناعي الطبي</span>
                     <span className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400">أخلاقيات المهن</span>
                     <span className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400">إدارة الجودة والسلامة</span>
                     <span className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-indigo-700 dark:text-indigo-400">النشر الدولي وقواعد البيانات</span>
                  </div>
                </div>

              </div>
            </div>
            
            <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 flex justify-center bg-slate-50 dark:bg-slate-800/50 w-full shrink-0">
              <button onClick={closeModals} className="px-10 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-transform hover:-translate-y-1 shadow-lg border-none cursor-pointer w-full md:w-auto">
                إغلاق القائمة
              </button>
            </div>
          </div>
        </motion.div>
      )}

    </AnimatePresence>
  );
}
