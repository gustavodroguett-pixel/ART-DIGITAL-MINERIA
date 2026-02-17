
import React, { useState, useEffect } from 'react';
import { Worker } from '../types';

interface TeamSelectionProps {
  team: Worker[];
  onAddWorker: (worker: Worker) => void;
  onRemoveWorker: (id: string) => void;
  onToggleReady: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const TeamSelection: React.FC<TeamSelectionProps> = ({ 
  team, 
  onAddWorker, 
  onRemoveWorker, 
  onToggleReady, 
  onNext, 
  onBack 
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRut, setNewRut] = useState('');
  const [newName, setNewName] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStep, setVerificationStep] = useState(0);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const handleVerify = async () => {
    if (!newRut) return;
    setIsVerifying(true);
    setVerificationStep(1); // Consultando Portal de Acreditación
    
    // Simulación de latencia de red industrial
    await new Promise(r => setTimeout(r, 800));
    setVerificationStep(2); // Verificando Exámenes Ocupacionales
    await new Promise(r => setTimeout(r, 800));
    setVerificationStep(3); // Validando Cursos RC y Licencias
    await new Promise(r => setTimeout(r, 800));

    const roles = ['Ayudante', 'Técnico', 'Operador', 'Mecánico'];
    const mockRole = roles[Math.floor(Math.random() * roles.length)];
    const mockName = newName || `Trabajador ${team.length + 1}`;

    // Lógica de validación simulada: si el RUT termina en 0, simular falta de acreditación
    const isAccredited = !newRut.endsWith('0');

    if (isAccredited) {
      onAddWorker({
        id: Math.random().toString(36).substr(2, 9),
        name: mockName,
        rut: newRut,
        isReady: false,
        hasApprovedCourses: true,
        supervisorValidated: false,
        role: mockRole,
        certifications: ['RC01', 'RC05']
      });
      setNewRut('');
      setNewName('');
      setShowAddForm(false);
      setIsVerifying(false);
      setVerificationStep(0);
    } else {
      alert("ERROR DE ACREDITACIÓN: El trabajador presenta cursos RC vencidos o examen ocupacional no vigente en el Portal de Colaboradores.");
      setIsVerifying(false);
      setVerificationStep(0);
    }
  };

  const isTeamValid = team.length > 0 && team.every(w => w.isReady);

  return (
    <div className="animate-fadeIn space-y-4 pb-24">
      {/* Indicador de Estado de Conexión */}
      <div className="bg-industrial-blue text-white p-3 rounded-xl flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Sincronizado: Base de Datos Codelco</span>
        </div>
        <i className="fa-solid fa-cloud-check text-blue-400"></i>
      </div>

      <div className="bg-orange-50 border border-orange-100 p-3 rounded-xl flex items-start gap-3">
        <i className="fa-solid fa-user-shield text-codelco-orange mt-1"></i>
        <p className="text-[10px] text-orange-800 font-bold leading-tight uppercase">
          Toda incorporación requiere validación de <span className="underline">Acreditación SICEP</span> y cursos de seguridad vigentes.
        </p>
      </div>

      {/* Lista de Trabajadores con Status de Acreditación */}
      <div className="space-y-3">
        {team.map((worker) => (
          <div key={worker.id} className="bg-white border-2 border-gray-100 rounded-2xl p-4 flex items-center gap-4 relative group hover:border-orange-200 transition-all shadow-sm">
            <div className="w-12 h-12 bg-[#2c3e50] rounded-full flex items-center justify-center text-white font-black text-sm shrink-0 shadow-inner">
              {getInitials(worker.name)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-black text-gray-800 text-sm truncate uppercase tracking-tight">
                  {worker.name}
                </h4>
                {worker.hasApprovedCourses && (
                  <i className="fa-solid fa-circle-check text-green-500 text-[10px]" title="Acreditado"></i>
                )}
              </div>
              <p className="text-[10px] text-gray-400 font-bold tracking-wider">
                {worker.role} | {worker.rut}
              </p>
              
              <div className="flex gap-2 mt-2">
                <span className="text-[7px] font-black px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-100 uppercase">
                  Examen Vigente
                </span>
                <span className="text-[7px] font-black px-1.5 py-0.5 rounded bg-green-50 text-green-600 border border-green-100 uppercase">
                  RC Aprobados
                </span>
              </div>
            </div>

            <div 
              onClick={() => onToggleReady(worker.id)}
              className={`w-10 h-10 rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer transition-all shrink-0 ${
                worker.isReady 
                ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-100' 
                : 'border-gray-100 bg-gray-50 text-gray-300'
              }`}
            >
              <i className="fa-solid fa-check text-xs"></i>
              <span className="text-[6px] font-black mt-0.5 uppercase">Apto</span>
            </div>

            {worker.id !== 'main' && (
              <button 
                onClick={() => onRemoveWorker(worker.id)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Agregar Personal Form con Verificación Inteligente */}
      {showAddForm ? (
        <div className="bg-white border-2 border-codelco-orange p-6 rounded-[2.5rem] shadow-2xl animate-slideIn space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-[10px] font-black text-codelco-orange uppercase tracking-[0.2em]">Verificación de Personal</h4>
            {!isVerifying && (
              <button onClick={() => setShowAddForm(false)} className="text-gray-300 hover:text-red-500">
                <i className="fa-solid fa-circle-xmark text-lg"></i>
              </button>
            )}
          </div>

          {!isVerifying ? (
            <div className="space-y-3">
              <div className="relative">
                <i className="fa-solid fa-address-card absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                <input 
                  type="text" 
                  placeholder="RUT (Ej: 12.345.678-9)"
                  value={newRut}
                  onChange={(e) => setNewRut(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-codelco-orange focus:bg-white outline-none text-sm font-bold transition-all"
                />
              </div>
              <div className="relative">
                <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                <input 
                  type="text" 
                  placeholder="Nombre completo"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-codelco-orange focus:bg-white outline-none text-sm font-bold transition-all"
                />
              </div>
              <button 
                onClick={handleVerify}
                className="w-full py-4 bg-codelco-orange text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-orange-100"
              >
                <i className="fa-solid fa-magnifying-glass-chart"></i>
                VERIFICAR ACREDITACIÓN
              </button>
            </div>
          ) : (
            <div className="py-10 flex flex-col items-center justify-center space-y-6">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-orange-100 border-t-codelco-orange rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <i className="fa-solid fa-server text-codelco-orange animate-pulse"></i>
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-xs font-black text-gray-800 uppercase animate-pulse">
                  {verificationStep === 1 && 'Consultando Portal Colaboradores...'}
                  {verificationStep === 2 && 'Validando Exámenes Médicos...'}
                  {verificationStep === 3 && 'Verificando Cursos RC...'}
                </p>
                <div className="flex gap-1 justify-center">
                  {[1, 2, 3].map(s => (
                    <div key={s} className={`h-1 w-8 rounded-full transition-all duration-300 ${s <= verificationStep ? 'bg-codelco-orange' : 'bg-gray-100'}`}></div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <button 
          onClick={() => setShowAddForm(true)}
          className="w-full py-5 bg-white border-2 border-dashed border-gray-200 rounded-[2rem] text-gray-400 hover:border-codelco-orange hover:text-codelco-orange transition-all flex flex-col items-center justify-center gap-1 group"
        >
          <i className="fa-solid fa-user-plus text-2xl mb-1 group-hover:scale-110 transition-transform"></i>
          <span className="font-black text-[10px] uppercase tracking-widest">Incorporar trabajador acreditado</span>
        </button>
      )}

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/90 backdrop-blur-xl border-t border-gray-100 flex gap-4 z-50">
        <button 
          onClick={onBack}
          className="w-14 h-14 bg-gray-100 text-gray-500 rounded-2xl flex items-center justify-center hover:bg-gray-200 transition-colors"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <button 
          disabled={!isTeamValid}
          onClick={onNext}
          className={`flex-1 py-4 rounded-2xl font-black transition-all text-sm tracking-widest ${
            isTeamValid 
              ? 'bg-codelco-orange text-white shadow-xl shadow-orange-200 hover:-translate-y-1' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isTeamValid ? 'CONTINUAR CON EL EQUIPO →' : 'DECLARAR APTITUD PERSONAL'}
        </button>
      </div>
    </div>
  );
};

export default TeamSelection;
