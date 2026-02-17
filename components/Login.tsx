
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (rut: string, pass: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [rut, setRut] = useState('');
  const [password, setPassword] = useState('');

  const formatRut = (value: string) => {
    let clean = value.replace(/[^0-9kK]/g, '');
    if (clean.length > 9) clean = clean.slice(0, 9);
    return clean;
  };

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRut(formatRut(e.target.value));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(rut, password);
  };

  return (
    <div className="min-h-screen-mobile bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Fondo con degradado de cobre */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-codelco-orange opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#2c3e50] opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full animate-fadeIn z-10">
        <div className="flex flex-col items-center mb-10">
          {/* Logo Corporativo Codelco */}
          <div className="w-48 mb-8">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Logo_Codelco.svg/1200px-Logo_Codelco.svg.png" 
              alt="Codelco Logo Oficial" 
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
          
          <div className="text-center">
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-1 uppercase">ART DIGITAL</h1>
            <div className="flex items-center justify-center gap-4">
              <span className="h-[2px] w-8 bg-codelco-orange rounded-full"></span>
              <p className="text-[10px] font-black text-codelco-orange uppercase tracking-[0.25em]">SISTEMA DE GESTIÓN DE RIESGO</p>
              <span className="h-[2px] w-8 bg-codelco-orange rounded-full"></span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-[3rem] p-10 shadow-2xl shadow-orange-100/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Identificación Personal</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-codelco-orange transition-colors">
                  <i className="fa-solid fa-id-card"></i>
                </div>
                <input 
                  type="text" 
                  value={rut}
                  onChange={handleRutChange}
                  placeholder="RUT del trabajador"
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-codelco-orange focus:bg-white outline-none transition-all font-bold text-gray-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Contraseña Unificada</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-codelco-orange transition-colors">
                  <i className="fa-solid fa-lock"></i>
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-codelco-orange focus:bg-white outline-none transition-all font-bold text-gray-800"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-codelco-orange text-white rounded-2xl font-black text-lg shadow-xl shadow-orange-200/50 hover:shadow-orange-300/60 hover:-translate-y-1 active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-4 group"
            >
              <span>INGRESAR AL SISTEMA</span>
              <i className="fa-solid fa-chevron-right text-sm group-hover:translate-x-1 transition-transform"></i>
            </button>
          </form>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4">Corporación Nacional del Cobre de Chile</p>
          <div className="flex justify-center gap-4 opacity-20 grayscale">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Logo_Codelco.svg/1200px-Logo_Codelco.svg.png" className="h-4" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
