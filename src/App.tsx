import { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import Specialties from './components/Specialties';
import RecentArticles from './components/RecentArticles';
import Footer from './components/Footer';
import Modals from './components/Modals';
import ZarraWidget from './components/ZarraWidget';

export type ModalType = 'islamiyat' | 'universities' | 'higherStudies' | 'generalMedicine' | 'obstetricsGynecology' | 'dentistry' | 'nursing' | 'pharmacy' | 'pediatrics' | 'appliedSciences' | 'zarra' | null;

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const handleOpenModal = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.modalType) {
        openModal(customEvent.detail.modalType as ModalType);
      }
    };
    window.addEventListener('open-modal', handleOpenModal);
    return () => window.removeEventListener('open-modal', handleOpenModal);
  }, []);

  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const openModal = (modal: ModalType) => {
    setActiveModal(modal);
    closeSidebar();
  };
  const closeModal = () => setActiveModal(null);

  if (window.location.pathname === '/widget') {
    return (
      <div className="w-full h-screen overflow-hidden bg-white dark:bg-slate-900 border-none m-0 p-0 font-sans" dir="rtl">
        <ZarraWidget />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen relative overflow-x-hidden">
       <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={closeSidebar} 
          openModal={openModal} 
       />

       {isSidebarOpen && (
         <div 
           className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm lg:hidden"
           onClick={closeSidebar}
         />
       )}

       <div className="flex-1 flex flex-col w-full lg:mr-64 relative transition-all duration-300 ease-in-out">
         <Header 
            toggleSidebar={toggleSidebar} 
            isDarkMode={isDarkMode} 
            toggleDarkMode={toggleDarkMode} 
         />

         <main className="flex-1 p-4 md:p-8 space-y-16 max-w-7xl mx-auto w-full">
            <Hero />
            <Specialties />
            <RecentArticles />
         </main>

         <Footer />
       </div>

       <Modals 
          activeModal={activeModal} 
          setActiveModal={setActiveModal} 
          closeModals={closeModal} 
       />
       <ZarraWidget />
    </div>
  )
}
