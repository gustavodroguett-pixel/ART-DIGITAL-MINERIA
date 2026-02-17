
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  workerName: string;
}

const Layout: React.FC<LayoutProps> = ({ children, workerName }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Device Top Bar Mockup */}
      <div className="max-w-md mx-auto bg-[#1e293b] text-white px-5 py-3 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.15em]">
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-tower-broadcast text-blue-400 animate-pulse"></i>
          <span>Red Minera Industrial</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <i className="fa-solid fa-signal"></i>
            4G LTE
          </span>
          <span>10:45 AM</span>
        </div>
      </div>

      <main>{children}</main>

      {/* Floating Logo Footer - El icono de Codelco que toda app tiene en su versión institucional */}
      <div className="fixed bottom-6 right-6 flex flex-col items-end pointer-events-none z-[100]">
        <div className="bg-white p-3 rounded-2xl shadow-2xl border border-gray-100 opacity-60 backdrop-blur-sm">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Logo_Codelco.svg/1200px-Logo_Codelco.svg.png" 
            alt="Codelco Chile" 
            className="h-10 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Layout;
