
import React from 'react';
import { Task, Control } from '../types';
import { MOCK_CONTROLS } from '../constants';

interface RiskAssessmentProps {
  tasks: Task[];
  controls: Record<string, boolean>;
  onToggle: (id: string, value: boolean) => void;
  onNext: () => void;
  onBack: () => void;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ tasks, controls, onToggle, onNext, onBack }) => {
  const activeControls = MOCK_CONTROLS;
  const isAllChecked = activeControls.every(c => controls[c.id]);

  return (
    <div className="animate-slideIn pb-24 space-y-6">
      {/* Resumen de RCs Seleccionados */}
      <div className="bg-industrial-blue text-white rounded-3xl p-5 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl">
          <i className="fa-solid fa-shield-virus"></i>
        </div>
        <div className="relative z-10">
          <p className="text-blue-200 font-black text-[10px] uppercase tracking-[0.2em] mb-2">Inventario de Riesgos Críticos</p>
          <div className="flex flex-wrap gap-2">
            {tasks.map(task => (
              <div key={task.id} className="bg-white/20 px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-2">
                <i className={`fa-solid ${task.icon} text-xs`}></i>
                <span className="text-[10px] font-black uppercase tracking-tight">{task.rcCode}: {task.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lista de Controles Unificados */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50 border border-gray-100">
        <div className="bg-orange-50/50 p-4 border-b border-orange-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-codelco-orange/10 flex items-center justify-center text-codelco-orange shrink-0">
            <i className="fa-solid fa-list-check text-sm"></i>
          </div>
          <p className="text-[11px] text-gray-700 font-bold leading-tight">
            Verifique la presencia y efectividad de los controles transversales para los {tasks.length} riesgos identificados.
          </p>
        </div>

        <div className="bg-white">
          {activeControls.map((control, idx) => (
            <div key={control.id} className={`p-5 transition-all ${idx !== activeControls.length - 1 ? 'border-b border-gray-50' : ''}`}>
              <div className="flex gap-5">
                <div 
                  onClick={() => onToggle(control.id, !controls[control.id])}
                  className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-all shrink-0 ${
                    controls[control.id] 
                      ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-100 scale-105' 
                      : 'border-gray-100 bg-gray-50 text-transparent hover:border-industrial-blue'
                  }`}
                >
                  <i className="fa-solid fa-check text-lg"></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full tracking-wider ${
                      control.category === 'PREVENTIVO' ? 'bg-blue-50 text-blue-600' : 'bg-yellow-50 text-yellow-700'
                    }`}>
                      {control.category}
                    </span>
                  </div>
                  <h5 className="text-[14px] font-bold text-gray-800 leading-tight">
                    {control.question}
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!isAllChecked && (
        <div className="bg-red-600 text-white p-5 rounded-3xl shadow-xl shadow-red-100 flex items-start gap-4 animate-bounce-short">
          <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center text-xl shrink-0">
            <i className="fa-solid fa-hand"></i>
          </div>
          <div>
            <h6 className="font-black text-sm uppercase tracking-wider mb-1">DETENCIÓN OBLIGATORIA</h6>
            <p className="text-xs font-medium opacity-90 leading-relaxed">
              Faltan controles críticos por validar. <span className="underline font-black">NO INICIE LA TAREA</span> hasta que todos los items estén verificados.
            </p>
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/80 backdrop-blur-xl border-t border-gray-100 flex gap-4 z-50">
        <button 
          onClick={onBack}
          className="w-14 h-14 bg-gray-100 text-gray-500 rounded-2xl flex items-center justify-center hover:bg-gray-200 transition-colors"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <button 
          disabled={!isAllChecked}
          onClick={onNext}
          className={`flex-1 py-4 rounded-2xl font-black transition-all text-sm tracking-widest ${
            isAllChecked 
              ? 'bg-industrial-blue text-white shadow-xl shadow-blue-200 hover:-translate-y-1' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isAllChecked ? 'VERIFICAR CONTROLES →' : 'PENDIENTE'}
        </button>
      </div>
    </div>
  );
};

export default RiskAssessment;
