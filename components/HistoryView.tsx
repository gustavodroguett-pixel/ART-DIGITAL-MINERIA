
import React from 'react';

const HistoryView: React.FC = () => {
  const mockHistory = [
    { id: 1, date: '22/05/2024', location: 'Nivel -450', status: 'Aprobado', tasks: ['RC01', 'RC11'] },
    { id: 2, date: '21/05/2024', location: 'Planta Concentradora', status: 'Finalizado', tasks: ['RC05'] },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 animate-fadeIn pb-24">
      <h2 className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6 ml-2">Historial de Documentos</h2>
      
      <div className="space-y-4">
        {mockHistory.map(item => (
          <div key={item.id} className="bg-white border-2 border-gray-50 rounded-[2rem] p-5 shadow-sm hover:border-orange-100 transition-all">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">{item.date}</p>
                <h4 className="font-black text-gray-800 text-sm mt-0.5">{item.location}</h4>
              </div>
              <span className="text-[8px] font-black bg-green-50 text-green-600 px-2 py-1 rounded-full uppercase border border-green-100">
                {item.status}
              </span>
            </div>
            <div className="flex gap-1.5">
              {item.tasks.map(t => (
                <span key={t} className="text-[8px] font-black bg-gray-100 text-gray-500 px-2 py-1 rounded-lg uppercase">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 border-2 border-dashed border-gray-100 rounded-[2.5rem] text-center">
        <i className="fa-solid fa-box-open text-gray-200 text-3xl mb-3"></i>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-relaxed">No hay más registros<br/>disponibles en este turno</p>
      </div>
    </div>
  );
};

export default HistoryView;
