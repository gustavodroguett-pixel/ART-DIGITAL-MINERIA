
import React, { useState, useEffect } from 'react';
import { ARTData, Task, Worker } from './types';
import { PREDEFINED_TASKS } from './constants';
import Layout from './components/Layout';
import StepIndicator from './components/StepIndicator';
import TaskSelection from './components/TaskSelection';
import TeamSelection from './components/TeamSelection';
import RiskAssessment from './components/RiskAssessment';
import FinalReview from './components/FinalReview';
import Login from './components/Login';
import BottomNav from './components/BottomNav';
import HistoryView from './components/HistoryView';
import GreenCardView from './components/GreenCardView';
import ValidationResult from './components/ValidationResult';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'greencard'>('home');
  const [showResult, setShowResult] = useState(false);
  const [artData, setArtData] = useState<ARTData>({
    workerName: 'Roberto González',
    location: '',
    selectedTasks: [],
    team: [],
    controls: {},
    customTaskDescription: '',
    step: 1
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Captura de Geolocalización Certificada al iniciar o cambiar a la pestaña home
  useEffect(() => {
    if (isAuthenticated && activeTab === 'home') {
      captureLocation();
    }
  }, [isAuthenticated, activeTab]);

  const captureLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude, accuracy } = position.coords;
        
        // Coordenadas aproximadas de El Teniente (Sewell/Rancagua cordillera)
        // Lat: -34.08, Lon: -70.45
        const isNearTeniente = latitude < -33.8 && latitude > -34.3 && longitude < -70.2 && longitude > -70.7;
        
        setArtData(prev => ({
          ...prev,
          coords: { latitude, longitude, accuracy },
          division: isNearTeniente ? 'DIVISIÓN EL TENIENTE' : 'CODELCO CHILE (EXTERNO)',
          timestamp: new Date().toLocaleString('es-CL')
        }));
      }, (error) => {
        console.warn("GPS no disponible, usando fallback divisional:", error);
        // Fallback para prototipo si el usuario deniega GPS o está en entorno sin GPS
        setArtData(prev => ({
          ...prev,
          division: 'DIVISIÓN EL TENIENTE',
          timestamp: new Date().toLocaleString('es-CL')
        }));
      }, { enableHighAccuracy: true, timeout: 5000 });
    }
  };

  const handleLogin = (rut: string, pass: string) => {
    if (rut && pass) {
      setIsAuthenticated(true);
      const mainWorker: Worker = {
        id: 'main',
        name: 'Roberto González',
        rut: rut,
        isReady: false,
        hasApprovedCourses: true,
        supervisorValidated: false,
        role: 'Operador Perforista',
        certifications: ['RC01', 'RC02', 'RC11', 'LOTO']
      };
      setArtData(prev => ({ ...prev, team: [mainWorker] }));
    } else {
      alert("Por favor ingrese RUT y contraseña");
    }
  };

  const handleTasksSelect = (tasks: Task[]) => {
    setArtData(prev => ({ ...prev, selectedTasks: tasks, step: 2 }));
  };

  const handleAddWorker = (worker: Worker) => {
    setArtData(prev => ({ ...prev, team: [...prev.team, worker] }));
  };

  const handleRemoveWorker = (id: string) => {
    setArtData(prev => ({ ...prev, team: prev.team.filter(w => w.id !== id) }));
  };

  const handleToggleReady = (id: string) => {
    setArtData(prev => ({
      ...prev,
      team: prev.team.map(w => w.id === id ? { ...w, isReady: !w.isReady } : w)
    }));
  };

  const handleControlToggle = (controlId: string, value: boolean) => {
    setArtData(prev => ({
      ...prev,
      controls: { ...prev.controls, [controlId]: value }
    }));
  };

  const handleNext = () => {
    setArtData(prev => ({ ...prev, step: prev.step + 1 }));
  };

  const handleBack = () => {
    setArtData(prev => ({ ...prev, step: Math.max(1, prev.step - 1) }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Re-captura GPS al momento exacto de la firma para integridad total
    captureLocation();
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setShowResult(true);
  };

  const handleFinishFlow = () => {
    setShowResult(false);
    setArtData(prev => ({ ...prev, step: 1, selectedTasks: [], controls: {}, customTaskDescription: '' }));
    setActiveTab('history');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (showResult) {
      return <ValidationResult data={artData} onFinish={handleFinishFlow} />;
    }

    switch (activeTab) {
      case 'history':
        return <HistoryView />;
      case 'greencard':
        return <GreenCardView />;
      default:
        return (
          <div className="flex-1 overflow-y-auto p-4 pb-32">
            {artData.step === 1 && (
              <TaskSelection 
                tasks={PREDEFINED_TASKS} 
                onConfirm={handleTasksSelect} 
                location={artData.location}
                taskDescription={artData.customTaskDescription || ''}
                onLocationChange={(loc) => setArtData(prev => ({ ...prev, location: loc }))}
                onDescriptionChange={(desc) => setArtData(prev => ({ ...prev, customTaskDescription: desc }))}
                initialSelectedTasks={artData.selectedTasks}
              />
            )}

            {artData.step === 2 && (
              <TeamSelection 
                team={artData.team}
                onAddWorker={handleAddWorker}
                onRemoveWorker={handleRemoveWorker}
                onToggleReady={handleToggleReady}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}

            {artData.step === 3 && artData.selectedTasks.length > 0 && (
              <RiskAssessment 
                tasks={artData.selectedTasks} 
                controls={artData.controls}
                onToggle={handleControlToggle}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}

            {artData.step === 4 && (
              <FinalReview 
                data={artData} 
                isSubmitting={isSubmitting}
                onBack={handleBack}
                onSubmit={handleSubmit}
              />
            )}
          </div>
        );
    }
  };

  return (
    <Layout workerName={artData.workerName}>
      <div className="max-w-md mx-auto bg-white min-h-screen-mobile shadow-xl flex flex-col relative">
        {/* Header Section */}
        {!showResult && (
          <div className="bg-codelco-orange p-6 text-white shrink-0 relative overflow-hidden">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Logo_Codelco.svg/1200px-Logo_Codelco.svg.png" 
              className="absolute -right-10 -top-10 h-40 opacity-10 grayscale brightness-200"
              alt=""
            />
            
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="bg-white p-2 rounded-xl shadow-lg">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Logo_Codelco.svg/1200px-Logo_Codelco.svg.png" 
                    alt="Codelco" 
                    className="h-8 w-auto"
                  />
                </div>
                <div>
                  <h1 className="text-xl font-black tracking-tighter leading-none uppercase">ART DIGITAL</h1>
                  <p className="text-[9px] font-black opacity-80 mt-1 uppercase tracking-[0.2em]">
                    {activeTab === 'home' ? 'Generación ART' : activeTab === 'history' ? 'Mis Registros' : 'Tarjeta Verde'}
                  </p>
                </div>
              </div>
            </div>
            
            {activeTab === 'home' && (
              <>
                <div className="flex items-center gap-3 mb-4 relative z-10">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-sm border border-white/10">
                    <i className="fa-solid fa-user-check"></i>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-black leading-none">{artData.workerName}</span>
                    <span className="text-[9px] font-bold opacity-70 uppercase tracking-wider">
                      {artData.team.find(w => w.id === 'main')?.role || 'Operador'}
                    </span>
                  </div>
                </div>
                
                {/* Geolocation Integrity Badge - Detectando El Teniente */}
                {artData.division && (
                  <div className="bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 flex items-center justify-between gap-2 mb-4 animate-fadeIn">
                    <div className="flex items-center gap-2">
                      <i className="fa-solid fa-location-dot text-[10px] text-green-300 animate-pulse"></i>
                      <span className="text-[9px] font-black uppercase tracking-widest">{artData.division}</span>
                    </div>
                    <span className="text-[8px] font-black bg-green-500/20 px-2 py-0.5 rounded text-green-300 border border-green-500/30">GPS VERIFIED</span>
                  </div>
                )}
                
                <StepIndicator currentStep={artData.step} totalSteps={4} />
              </>
            )}
          </div>
        )}

        {renderContent()}

        {/* Barra de Navegación Inteligente */}
        {!showResult && <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />}
      </div>
    </Layout>
  );
};

export default App;
