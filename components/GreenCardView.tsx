
import React from 'react';

const GreenCardView: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-6 animate-fadeIn pb-24 text-center">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-6 shadow-xl shadow-green-100">
        <i className="fa-solid fa-hand"></i>
      </div>
      
      <h2 className="text-2xl font-black text-gray-900 mb-2">TARJETA VERDE</h2>
      <p className="text-[10px] font-black text-green-600 uppercase tracking-[0.3em] mb-8">Derecho a decir que NO</p>

      <div className="bg-white border-2 border-green-500 rounded-[3rem] p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
        <p className="text-sm font-bold text-gray-700 leading-relaxed mb-8 italic">
          "Tengo la autoridad y la responsabilidad de detener cualquier trabajo si considero que las condiciones de seguridad no están garantizadas para mí o mis compañeros."
        </p>
        
        <button className="w-full py-5 bg-green-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-green-200 hover:-translate-y-1 active:scale-95 transition-all">
          EJERCER MI DERECHO AHORA
        </button>
      </div>

      <div className="mt-10 space-y-4">
        <div className="flex items-center gap-4 text-left p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <i className="fa-solid fa-circle-info text-blue-500 text-lg"></i>
          <p className="text-[10px] font-bold text-gray-500 uppercase leading-tight">Su jefatura será notificada de inmediato para revisar las condiciones en terreno.</p>
        </div>
      </div>
    </div>
  );
};

export default GreenCardView;
