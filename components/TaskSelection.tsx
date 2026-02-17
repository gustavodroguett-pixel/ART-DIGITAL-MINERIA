
import React, { useState } from 'react';
import { Task } from '../types';

interface TaskSelectionProps {
  tasks: Task[];
  location: string;
  taskDescription: string;
  onConfirm: (tasks: Task[]) => void;
  onLocationChange: (loc: string) => void;
  onDescriptionChange: (desc: string) => void;
  initialSelectedTasks?: Task[];
}

const MINA_SECTORS = ['ANDES NORTE', 'ANDESITA', 'DIAMANTE', 'RECURSOS NORTE'];
const SUPERFICIE_LOCATIONS = [
  'TRANQUE CARÉN', 
  'COYA', 
  'MAITENES', 
  'CALETONES', 
  'COLÓN', 
  'LA JUNTA', 
  'SEWELL', 
  'RAJO SUR'
];

const TaskSelection: React.FC<TaskSelectionProps> = ({ 
  tasks, 
  location, 
  taskDescription,
  onConfirm, 
  onLocationChange,
  onDescriptionChange,
  initialSelectedTasks = []
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(initialSelectedTasks.map(t => t.id)));

  // Análisis de la ubicación actual
  const isMina = location.startsWith('MINA');
  const isSuperficie = location.startsWith('SUPERFICIE');
  const areaType = isMina ? 'MINA' : isSuperficie ? 'SUPERFICIE' : '';
  
  // Extraer sector o locación actual entre corchetes []
  const currentSubLocation = location.match(/\[(.*?)\]/)?.[1] || '';
  
  // Extraer el detalle (lo que está después de los dos puntos)
  const locationDetail = location.includes(': ') ? location.split(': ')[1] : '';

  const filteredTasks = tasks.filter(task => 
    task.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    task.rcCode?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleTask = (task: Task) => {
    const next = new Set(selectedIds);
    if (next.has(task.id)) {
      next.delete(task.id);
    } else {
      next.add(task.id);
    }
    setSelectedIds(next);
  };

  const handleAreaSelect = (type: 'MINA' | 'SUPERFICIE') => {
    // Al cambiar de área principal, reiniciamos la sub-ubicación pero mantenemos el detalle si existe
    onLocationChange(`${type}: ${locationDetail}`);
  };

  const handleSubLocationSelect = (subLoc: string) => {
    onLocationChange(`${areaType} [${subLoc}]: ${locationDetail}`);
  };

  const handleDetailChange = (detail: string) => {
    const prefix = currentSubLocation ? `${areaType} [${currentSubLocation}]` : areaType;
    onLocationChange(`${prefix}: ${detail}`);
  };

  const handleConfirm = () => {
    const selectedTasks = tasks.filter(t => selectedIds.has(t.id));
    onConfirm(selectedTasks);
  };

  // Validación: Debe tener área principal y sub-ubicación seleccionada
  const isSubLocationValid = currentSubLocation !== '';
  const isFormComplete = areaType !== '' && isSubLocationValid && taskDescription.trim() !== '' && selectedIds.size > 0;

  return (
    <div className="space-y-6 animate-fadeIn pb-24">
      {/* Ubicación y Tarea Header */}
      <div className="space-y-4">
        {/* Selector de Área Principal */}
        <div className="bg-white border-2 border-gray-100 p-5 rounded-3xl shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-industrial-blue/10 rounded-lg flex items-center justify-center text-industrial-blue">
              <i className="fa-solid fa-map-location-dot"></i>
            </div>
            <h3 className="text-gray-900 font-black text-sm uppercase tracking-tight">Área de Trabajo</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => handleAreaSelect('MINA')}
              className={`py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex flex-col items-center gap-2 border-2 transition-all ${
                areaType === 'MINA' 
                  ? 'bg-industrial-blue border-industrial-blue text-white shadow-lg' 
                  : 'bg-gray-50 border-transparent text-gray-400'
              }`}
            >
              <i className="fa-solid fa-mountain-sun text-lg"></i>
              MINA
            </button>
            <button
              onClick={() => handleAreaSelect('SUPERFICIE')}
              className={`py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex flex-col items-center gap-2 border-2 transition-all ${
                areaType === 'SUPERFICIE' 
                  ? 'bg-industrial-blue border-industrial-blue text-white shadow-lg' 
                  : 'bg-gray-50 border-transparent text-gray-400'
              }`}
            >
              <i className="fa-solid fa-industry text-lg"></i>
              SUPERFICIE
            </button>
          </div>

          {/* Selector de Sub-Ubicaciones (Mina o Superficie) */}
          {areaType && (
            <div className="mb-6 animate-fadeIn">
              <div className="flex items-center gap-2 mb-4 px-1">
                <span className="h-[1px] flex-1 bg-gray-100"></span>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  {areaType === 'MINA' ? 'Seleccione Sector Mina' : 'Seleccione Instalación'}
                </p>
                <span className="h-[1px] flex-1 bg-gray-100"></span>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {(areaType === 'MINA' ? MINA_SECTORS : SUPERFICIE_LOCATIONS).map(item => (
                  <button
                    key={item}
                    onClick={() => handleSubLocationSelect(item)}
                    className={`py-3.5 px-3 rounded-xl text-[10px] font-black border-2 transition-all text-center leading-none flex items-center justify-center min-h-[50px] ${
                      currentSubLocation === item
                        ? 'bg-orange-50 border-codelco-orange text-codelco-orange shadow-sm'
                        : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200 active:bg-gray-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Detalle Específico */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Detalle Específico / Referencia</label>
            <div className="relative">
              <i className="fa-solid fa-location-crosshairs absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"></i>
              <input 
                type="text" 
                value={locationDetail}
                onChange={(e) => handleDetailChange(e.target.value)}
                className="w-full pl-11 pr-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-industrial-blue outline-none transition-all text-sm font-bold text-gray-700"
                placeholder="Ej: Frontón 4, Taller Mecánico, Piso 2..."
              />
            </div>
          </div>
        </div>

        {/* Tarea a Realizar */}
        <div className="bg-white border-2 border-gray-100 p-5 rounded-3xl shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-codelco-orange/10 rounded-lg flex items-center justify-center text-codelco-orange">
              <i className="fa-solid fa-list-check"></i>
            </div>
            <h3 className="text-gray-900 font-black text-sm uppercase tracking-tight">Tarea a Realizar</h3>
          </div>
          <textarea 
            rows={2}
            value={taskDescription}
            onChange={(e) => onDescriptionChange(e.target.value)}
            className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-codelco-orange outline-none transition-all text-sm font-bold text-gray-700 resize-none shadow-inner"
            placeholder="Describa brevemente la actividad programada..."
          />
        </div>
      </div>

      {/* Identify Risks Search */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-md z-10 py-2 -mx-2 px-2">
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input 
            type="text"
            placeholder="Buscar Riesgo Crítico (Ej: RC02)..."
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-100 rounded-2xl focus:border-codelco-orange outline-none text-sm transition-all shadow-xl shadow-gray-200/10 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-gray-500 font-bold text-xs uppercase tracking-widest">
            Riesgos Críticos ({selectedIds.size})
          </h3>
          <span className="text-[10px] font-black text-codelco-orange bg-orange-50 px-2 py-1 rounded-full uppercase">Estándar de Seguridad</span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {filteredTasks.map((task) => {
            const isSelected = selectedIds.has(task.id);
            return (
              <button
                key={task.id}
                onClick={() => toggleTask(task)}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left active:scale-[0.98] ${
                  isSelected 
                    ? 'border-codelco-orange bg-orange-50/50 shadow-md' 
                    : 'bg-white border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 border transition-all ${
                  isSelected ? 'bg-codelco-orange text-white border-codelco-orange' : 'bg-gray-50 text-gray-400 border-gray-100'
                }`}>
                  <span className="text-[8px] font-black leading-none mb-1 opacity-80">{task.rcCode}</span>
                  <i className={`fa-solid ${task.icon} text-lg`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`font-black text-sm leading-tight truncate transition-colors ${isSelected ? 'text-codelco-orange' : 'text-gray-800'}`}>
                    {task.name}
                  </h4>
                  <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1 italic">{task.description}</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  isSelected ? 'bg-codelco-orange border-codelco-orange text-white' : 'border-gray-100'
                }`}>
                  {isSelected && <i className="fa-solid fa-check text-[10px]"></i>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/90 backdrop-blur-xl border-t border-gray-100 flex gap-4 z-50">
        <button 
          disabled={!isFormComplete}
          onClick={handleConfirm}
          className={`flex-1 py-4 rounded-2xl font-black transition-all text-sm tracking-widest shadow-2xl ${
            isFormComplete
              ? 'bg-industrial-blue text-white shadow-blue-200 hover:-translate-y-1' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {!areaType ? 'SELECCIONE ÁREA' : !isSubLocationValid ? 'SELECCIONE UBICACIÓN' : !taskDescription ? 'FALTA DESCRIPCIÓN TAREA' : selectedIds.size === 0 ? 'SELECCIONE RC' : `CONTINUAR →`}
        </button>
      </div>
    </div>
  );
};

export default TaskSelection;
