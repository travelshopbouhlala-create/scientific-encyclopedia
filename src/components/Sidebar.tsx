import { X, Home, BookOpen, GraduationCap, Monitor, Stethoscope, Bot } from 'lucide-react';
import { ModalType } from '../App';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  openModal: (modal: ModalType) => void;
}

export default function Sidebar({ isOpen, onClose, openModal }: SidebarProps) {
  return (
    <aside 
      className={`fixed top-0 bottom-0 right-0 z-50 w-64 bg-brand-primary text-white flex flex-col shadow-2xl transition-transform duration-300 ease-in-out transform lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex flex-col items-center justify-center p-6 border-b border-brand-dark/50 bg-brand-dark/20 relative w-full">
        <div className="w-full text-right">
          <h1 className="text-xl font-bold text-white mb-1 tracking-tight">موسوعة بوحلالة</h1>
          <p className="text-xs text-brand-secondary/90">موسوعة بوحلالة العلمية</p>
        </div>
        <button 
          className="absolute left-4 top-6 lg:hidden text-slate-300 hover:text-white bg-white/10 rounded-full p-1 border-none cursor-pointer"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
        <ul className="space-y-1.5 px-3">
          <li className="mb-4">
            <button 
              onClick={() => {
                window.dispatchEvent(new Event('toggle-zarra'));
                onClose();
              }}
              className="w-full border-none flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-500 hover:to-blue-400 shadow-lg hover:shadow-indigo-500/25 cursor-pointer transform hover:-translate-y-0.5"
            >
              <Bot className="w-5 h-5 animate-pulse" />
              <span className="font-bold text-base">المساعدة الذكية ZARRA</span>
            </button>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 bg-brand-secondary/20 text-brand-secondary border-r-4 border-brand-secondary shadow-inner">
              <Home className="w-5 h-5" />
              <span className="font-bold">الرئيسية</span>
            </a>
          </li>
          <li>
            <button 
              onClick={() => openModal('islamiyat')}
              className="w-full border-none bg-transparent flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-300 hover:bg-brand-primary/80 hover:text-white hover:pr-6 cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span className="font-medium">إسلاميات</span>
            </button>
          </li>
          <li>
            <button 
              onClick={() => openModal('higherStudies')}
              className="w-full border-none bg-transparent flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-300 hover:bg-brand-primary/80 hover:text-white hover:pr-6 cursor-pointer"
            >
              <GraduationCap className="w-5 h-5" />
              <span className="font-medium">الدراسات العليا</span>
            </button>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-300 hover:bg-brand-primary/80 hover:text-white hover:pr-6">
              <Monitor className="w-5 h-5" />
              <span className="font-medium">المكتبة الرقمية</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-300 hover:bg-brand-primary/80 hover:text-white hover:pr-6">
              <GraduationCap className="w-5 h-5" />
              <span className="font-medium">الجامعات</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-300 hover:bg-brand-primary/80 hover:text-white hover:pr-6">
              <Stethoscope className="w-5 h-5" />
              <span className="font-medium">تطبيقات الطب</span>
            </a>
          </li>
        </ul>
      </div>

      <div className="p-5 bg-brand-dark flex flex-col items-center justify-center text-center border-t border-white/10">
         <p className="text-xs text-slate-400 font-medium">طُورّت لمساعدة الطلاب © 2026</p>
      </div>
    </aside>
  );
}
