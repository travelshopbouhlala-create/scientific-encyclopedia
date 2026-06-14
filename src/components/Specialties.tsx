import { Stethoscope, Pill, Monitor, HardHat, BrainCircuit, Calculator } from 'lucide-react';

export default function Specialties() {
  const specialties = [
    { name: 'الطب', icon: Stethoscope, color: 'bg-blue-500', desc: 'مقالات وأبحاث طبية موثوقة لمختلف التخصصات السريرية.' },
    { name: 'الصيدلة', icon: Pill, color: 'bg-emerald-500', desc: 'دليلك الشامل للأدوية والتركيبات الصيدلانية الحديثة.' },
    { name: 'التكنولوجيا', icon: Monitor, color: 'bg-indigo-500', desc: 'آخر التطورات التقنية وحلول الأنظمة الذكية والبرمجيات.' },
    { name: 'الهندسة', icon: HardHat, color: 'bg-amber-500', desc: 'المراجع الهندسية، التصميمات المعمارية والإنشائية.' },
    { name: 'الذكاء الاصطناعي', icon: BrainCircuit, color: 'bg-purple-500', desc: 'خوارزميات التعلم الآلي وتطبيقات الذكاء الحديثة المتنوعة.' },
    { name: 'الرياضيات', icon: Calculator, color: 'bg-rose-500', desc: 'نظريات رياضية ومعادلات متقدمة مشروحة بلغة مبسطة.' },
  ];

  return (
    <section className="space-y-8 mb-16">
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white relative inline-block">
          التخصصات العلمية
          <span className="absolute -bottom-2 right-0 w-1/2 h-1 bg-brand-secondary rounded-full" />
        </h3>
        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800 hidden md:block" />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {specialties.map((spec, i) => (
          <a key={i} href="#" className="group relative bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-brand-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className={`w-14 h-14 ${spec.color} rounded-2xl flex items-center justify-center text-white mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-md relative z-10`}>
              <spec.icon className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-primary dark:group-hover:text-brand-secondary transition-colors relative z-10">{spec.name}</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed relative z-10">{spec.desc}</p>
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-secondary to-brand-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        ))}
      </div>
    </section>
  );
}
