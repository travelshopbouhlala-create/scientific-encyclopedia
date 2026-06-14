import { Calendar, ArrowLeft } from 'lucide-react';
import { mockPosts } from '../data';

export default function RecentArticles() {
  return (
    <section id="recent-articles" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white relative inline-block">
          أحدث المقالات المضافة
          <span className="absolute -bottom-2 right-0 w-1/3 h-1 bg-brand-secondary rounded-full" />
        </h3>
        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800 hidden md:block" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockPosts.map((post) => (
          <article key={post.id} className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 flex flex-col">
            <div className="relative h-56 overflow-hidden">
              <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors z-10 mix-blend-multiply" />
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 right-4 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur text-brand-primary dark:text-brand-secondary px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                {post.label}
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col bg-white dark:bg-slate-800 relative z-20 -mt-4 rounded-t-3xl border-t border-slate-100 dark:border-slate-700">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-secondary transition-colors leading-snug">
                <a href="#">{post.title}</a>
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-1 mb-5">
                {post.snippet}
              </p>
              
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700/50 pt-5 mt-auto">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                  <span className="font-medium">{post.date}</span>
                </div>
                <a href="#" className="flex items-center gap-1.5 text-brand-primary dark:text-brand-secondary font-bold hover:gap-2.5 transition-all outline-none">
                  اقرأ المزيد
                  <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
