import React, { useState } from 'react';
import { APP_NAME, DESIGNER_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'لوحة القيادة', icon: '📊' },
    { id: 'questions', label: 'بنك الأسئلة', icon: '📝' },
    { id: 'mistakes', label: 'Kill Mistakes', icon: '🎯' },
    { id: 'library', label: 'المكتبة', icon: '📚' },
    { id: 'profile', label: 'الإعدادات', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans text-right" dir="rtl">
      {/* Mobile Header */}
      <div className="md:hidden bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-20">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-2xl">
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
        <h1 className="text-xl font-bold text-primary">{APP_NAME}</h1>
        <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-secondary font-bold">ل</div>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 right-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6 border-b flex flex-col items-center">
          <div className="w-20 h-20 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center text-white text-3xl font-bold mb-3 shadow-md">
            لين
          </div>
          <h2 className="text-xl font-bold text-gray-800">أهلاً يا مبدعة! ✨</h2>
          <p className="text-sm text-gray-500 mt-1">الصف الأول متوسط</p>
        </div>
        
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-primary text-white shadow-md transform scale-105' 
                  : 'text-gray-600 hover:bg-purple-50 hover:text-primary'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t bg-gray-50">
           <p className="text-xs text-center text-gray-400 font-medium">{DESIGNER_NAME}</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {children}
      </main>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
