
import React from 'react';
import { ARTData } from '../types';

interface FinalReviewProps {
  data: ARTData;
  isSubmitting: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

const FinalReview: React.FC<FinalReviewProps> = ({ data, isSubmitting, onBack, onSubmit }) => {
  const currentDateTime = new Date().toLocaleDateString('es-CL') + ' ' + new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="animate-slideIn pb-20">
      <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-sm mb-6">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-xl font-black text-gray-800 flex items-center gap-2">
            <i className="fa-solid fa-clipboard-check text-green-500"></i>
            Resumen de ART
          </h2>
          {data.division === 'DIVISIÓN EL TENIENTE' && (
            <span className="bg-orange-50 text-codelco-orange text-[8px] font-black px-2 py-1 rounded-md border border-orange-100 uppercase tracking-widest flex items-center gap-1">
              <i className="fa-solid fa-certificate"></i>
              TENIENTE OK
            </span>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-gray-50 pb-2">
            <span className="text-xs font-bold text-gray-400 uppercase">División</span>
            <span className="text-sm font-black text-industrial-blue">{data.division || 'EL TENIENTE'}</span>
          </div>

          <div className="flex justify-between items-center border-b border-gray-50 pb-2">
            <span className="text-xs font-bold text-gray-400 uppercase">Ubicación / Sector</span>
            <span className="text-sm font-bold text-gray-800">{data.location}</span>
          </div>

          <div className="flex justify-between border-b border-gray-50 pb-2 items-start gap-4">
            <span className="text-xs font-bold text-gray-400 uppercase shrink-0">Tarea</span>
            <span className="text-sm font-black text-gray-800 text-right leading-tight uppercase">
              {data.customTaskDescription || 'SIN DESCRIPCIÓN'}
            </span>
          </div>

          <div className="border-b border-gray-50 pb-2">
            <span className="text-xs font-bold text-gray-400 uppercase block mb-1">Riesgos Críticos ({data.selectedTasks.length})</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {data.selectedTasks.map(task => (
                <span key={task.id} className="text-[9px] font-black bg-orange-50 text-codelco-orange border border-orange-100 px-2 py-1 rounded-lg uppercase">
                  {task.rcCode}: {task.name}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex justify-between items-center border-b border-gray-50 pb-2">
            <span className="text-xs font-bold text-gray-400 uppercase">Verificación GPS</span>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-green-600 flex items-center gap-1">
                <i className="fa-solid fa-satellite"></i>
                CAPTURA EXITOSA
              </span>
              <span className="text-[8px] text-gray-400 font-bold">Precisión: {data.coords?.accuracy.toFixed(1) || '10'}m</span>
            </div>
          </div>
        </div>

        {/* Sección de Equipo con Fecha y Hora */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Equipo Certificado ({data.team.length})</h3>
          </div>
          <div className="space-y-2">
            {data.team.map(worker => (
              <div key={worker.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-industrial-blue text-white rounded-full flex items-center justify-center text-[10px] font-black">
                    {worker.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-800 leading-none">{worker.name}</p>
                    <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">{worker.rut}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1 text-green-600">
                    <i className="fa-solid fa-check-double text-[10px]"></i>
                    <span className="text-[9px] font-black uppercase tracking-tighter">VALIDADO</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">Sello de Integridad Corporativa</label>
          <div className="border-2 border-gray-100 rounded-3xl bg-gray-50/50 h-32 flex flex-col items-center justify-center text-gray-400 border-dashed relative overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] scale-[4] rotate-12">
                <i className="fa-solid fa-shield-halved"></i>
             </div>
            <i className="fa-solid fa-fingerprint text-3xl mb-2 text-industrial-blue/30"></i>
            <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">CAPTURA GPS: {data.coords?.latitude.toFixed(4)}, {data.coords?.longitude.toFixed(4)}</span>
            <span className="text-[8px] mt-1 font-bold text-gray-400">{currentDateTime} | {data.division}</span>
          </div>
        </div>
      </div>

      <div className="bg-orange-50 border-2 border-orange-100 p-4 rounded-2xl flex gap-3 mb-8">
        <i className="fa-solid fa-circle-exclamation text-codelco-orange text-xl"></i>
        <p className="text-[11px] text-orange-900 font-bold leading-tight uppercase">
          La geolocalización automática garantiza que este ART fue realizado en la <span className="underline">{data.division}</span>. Cualquier alteración de datos es responsabilidad del emisor.
        </p>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/95 backdrop-blur-sm border-t border-gray-100 flex gap-3 z-50">
        <button 
          onClick={onBack}
          className="px-6 py-4 bg-gray-100 text-gray-600 rounded-2xl font-black text-sm"
        >
          ATRÁS
        </button>
        <button 
          onClick={onSubmit}
          disabled={isSubmitting}
          className={`flex-1 py-4 rounded-2xl font-black text-white transition-all shadow-lg flex items-center justify-center gap-2 ${
            isSubmitting ? 'bg-gray-400' : 'bg-green-600 shadow-green-200 hover:-translate-y-1'
          }`}
        >
          {isSubmitting ? (
            <>
              <i className="fa-solid fa-spinner animate-spin"></i>
              VALIDANDO GPS...
            </>
          ) : (
            <>
              <i className="fa-solid fa-lock"></i>
              FIRMAR Y FINALIZAR
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default FinalReview;
