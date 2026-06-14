import { Menu, Search, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  toggleSidebar: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({ toggleSidebar, isDarkMode, toggleDarkMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8 max-w-7xl mx-auto">
         
         <div className="flex items-center gap-4 w-full md:w-auto">
           <button 
             className="p-2 lg:hidden text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer border-none bg-transparent"
             onClick={toggleSidebar}
           >
             <Menu className="w-6 h-6" />
           </button>

           <div className="relative w-full md:w-96 hidden md:block">
              <form onSubmit={e => e.preventDefault()} className="w-full">
                 <input 
                   type="text" 
                   placeholder="ابحث في الموسوعة (مقالات، تخصصات...)" 
                   className="w-full bg-slate-100 dark:bg-slate-800/50 text-slate-900 dark:text-white border border-transparent dark:border-slate-700/50 rounded-full py-2.5 pr-12 pl-4 focus:ring-2 focus:ring-brand-secondary outline-none transition-all duration-300 shadow-inner"
                 />
                 <Search className="absolute right-4 top-2.5 text-slate-400 w-5 h-5 pointer-events-none" />
              </form>
           </div>
         </div>
         
         <button 
           onClick={toggleDarkMode}
           className="p-2.5 text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-all duration-300 hover:rotate-12 cursor-pointer border-none"
         >
           {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
         </button>
      </div>
    </header>
  );
}
