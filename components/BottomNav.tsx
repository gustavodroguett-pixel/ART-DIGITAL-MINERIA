
import React from 'react';

interface BottomNavProps {
  activeTab: 'home' | 'history' | 'greencard';
  onTabChange: (tab: 'home' | 'history' | 'greencard') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-[60]">
      <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 px-6 py-3 flex justify-between items-center shadow-[0_-10px_25px_rgba(0,0,0,0.05)]">
        
        {/* HOME */}
        <button 
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-codelco-orange' : 'text-gray-400'}`}
        >
          <div className={`p-2 rounded-xl transition-all ${activeTab === 'home' ? 'bg-orange-50' : ''}`}>
            <i className="fa-solid fa-house-chimney text-xl"></i>
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">HOME</span>
        </button>

        {/* MIS ART */}
        <button 
          onClick={() => onTabChange('history')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'history' ? 'text-codelco-orange' : 'text-gray-400'}`}
        >
          <div className={`p-2 rounded-xl transition-all ${activeTab === 'history' ? 'bg-orange-50' : ''}`}>
            <i className="fa-solid fa-clipboard-list text-xl"></i>
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">MIS ART</span>
        </button>

        {/* TARJETA VERDE - EL BOTÓN SMART DE SEGURIDAD */}
        <button 
          onClick={() => onTabChange('greencard')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'greencard' ? 'text-green-600' : 'text-gray-400'}`}
        >
          <div className={`p-2 rounded-xl transition-all ${activeTab === 'greencard' ? 'bg-green-50' : ''}`}>
            <i className="fa-solid fa-hand text-xl"></i>
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">TARJETA VERDE</span>
        </button>

      </div>
    </div>
  );
};

export default BottomNav;
