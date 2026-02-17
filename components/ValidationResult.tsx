
import React, { useState, useEffect } from 'react';
import { ARTData } from '../types';

interface ValidationResultProps {
  data: ARTData;
  onFinish: () => void;
}

const ValidationResult: React.FC<ValidationResultProps> = ({ data, onFinish }) => {
  const [phase, setPhase] = useState<'qr' | 'validating' | 'approved'>('qr');
  const [artFolio] = useState(`ART-${Math.floor(100000 + Math.random() * 900000)}`);
  const [timestamp] = useState(new Date().toLocaleDateString('es-CL') + ' ' + new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    if (phase === 'validating') {
      const timer = setTimeout(() => setPhase('approved'), 2500);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-6 animate-fadeIn">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-codelco-orange"></div>
      
      {phase === 'qr' && (
        <div className="w-full max-w-sm flex flex-col items-center animate-slideIn">
          <div className="bg-orange-50 text-codelco-orange px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-orange-100">
            1. Documento Generado
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2 text-center">¡ART LISTO!</h2>
          <p className="text-gray-500 text-xs font-bold mb-8 text-center uppercase tracking-tight">Presente este código a su supervisor para validación en terreno</p>
          
          <div className="bg-white p-8 rounded-[3rem] shadow-2xl border-4 border-gray-50 relative group">
            <div className="absolute -inset-2 border-2 border-dashed border-codelco-orange/20 rounded-[3.5rem] animate-pulse"></div>
            {/* Simulación de QR */}
            <div className="w-48 h-48 bg-gray-50 rounded-2xl flex flex-wrap p-2 gap-1 overflow-hidden opacity-80">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className={`w-4 h-4 rounded-sm ${Math.random() > 0.5 ? 'bg-gray-800' : 'bg-transparent'}`}></div>
              ))}
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fa-solid fa-qrcode text-6xl text-gray-800 drop-shadow-md"></i>
              </div>
            </div>
          </div>

          <div className="mt-10 w-full space-y-3">
             <button 
              onClick={() => setPhase('validating')}
              className="w-full py-5 bg-industrial-blue text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl"
            >
              <i className="fa-solid fa-magnifying-glass-chart"></i>
              Simular Escaneo Supervisor
            </button>
            <div className="flex flex-col items-center gap-1 mt-4">
              <p className="text-[9px] text-gray-400 font-bold text-center uppercase tracking-tighter italic">Integridad de Datos Garantizada por GPS</p>
              <p className="text-[9px] text-gray-500 font-bold text-center uppercase tracking-tighter">Folio: {artFolio} | {timestamp}</p>
            </div>
          </div>
        </div>
      )}

      {phase === 'validating' && (
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-orange-100 border-t-codelco-orange rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fa-solid fa-user-shield text-3xl text-codelco-orange animate-pulse"></i>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Validando Identidad y Ubicación</h3>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mt-2">Sincronizando con SIGO Corporativo...</p>
          </div>
          <div className="bg-gray-50 px-6 py-3 rounded-2xl flex items-center gap-3 border border-gray-100">
             <i className="fa-solid fa-satellite-dish text-blue-500 animate-pulse text-xs"></i>
             <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter">Geoposicionamiento Confirmado</span>
          </div>
        </div>
      )}

      {phase === 'approved' && (
        <div className="w-full max-w-sm flex flex-col items-center animate-slideIn">
          <div className="w-24 h-24 bg-green-500 text-white rounded-[2rem] flex items-center justify-center text-5xl shadow-2xl shadow-green-200 mb-8 scale-110">
            <i className="fa-solid fa-check"></i>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase mb-1">¡APROBADO!</h2>
            <div className="flex items-center justify-center gap-2">
              <i className="fa-solid fa-location-shield text-green-600 text-xs"></i>
              <p className="text-green-600 text-[10px] font-black uppercase tracking-[0.3em]">GEOLOCALIZACIÓN INTEGRADA</p>
            </div>
          </div>

          <div className="w-full bg-white border-2 border-gray-100 rounded-[2.5rem] p-6 shadow-xl relative overflow-hidden mb-8">
            <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-50 pb-2 items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase shrink-0">ART Nº</span>
                <span className="text-xs font-black text-gray-800">{artFolio}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase shrink-0">División</span>
                <span className="text-xs font-black text-industrial-blue uppercase">{data.division || 'EL TENIENTE'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase shrink-0">Fecha y Hora</span>
                <span className="text-xs font-black text-gray-800">{timestamp}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase shrink-0">Ubicación</span>
                <span className="text-xs font-black text-gray-800">{data.location}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 items-start gap-4">
                <span className="text-[10px] font-black text-gray-400 uppercase shrink-0 pt-0.5">Tarea</span>
                <span className="text-xs font-black text-gray-800 text-right leading-tight uppercase">
                  {data.customTaskDescription}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase shrink-0">Lat/Long</span>
                <span className="text-[10px] font-black text-gray-800">
                  {data.coords ? `${data.coords.latitude.toFixed(5)}, ${data.coords.longitude.toFixed(5)}` : 'GPS_HIDDEN'}
                </span>
              </div>
              <div className="flex justify-between pt-2 items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase shrink-0">Sello Integridad</span>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 rounded uppercase flex items-center gap-1">
                    <i className="fa-solid fa-lock text-[8px]"></i>
                    CERTIFICADO
                  </span>
                  <span className="text-[7px] text-gray-300 font-bold uppercase mt-0.5">ID: {Math.random().toString(16).slice(2, 10).toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full bg-orange-50 border border-orange-100 rounded-2xl p-4 flex items-center justify-center gap-3 mb-10">
            <span className="text-[10px] font-black text-orange-800 uppercase text-center leading-tight">
              MÁS <span className="text-codelco-orange">SEGURO</span> + MÁS <span className="text-codelco-orange">RÁPIDO</span> = CUMPLIMIENTO <span className="underline">SIGO</span>
            </span>
          </div>

          <button 
            onClick={onFinish}
            className="w-full py-5 bg-industrial-blue text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors shadow-lg"
          >
            VOLVER AL PANEL PRINCIPAL
          </button>
        </div>
      )}
    </div>
  );
};

export default ValidationResult;
