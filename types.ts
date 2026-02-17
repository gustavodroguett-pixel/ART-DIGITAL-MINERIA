
export interface Task {
  id: string;
  name: string;
  icon: string;
  riskLevel: 'CRÍTICO' | 'ALTO' | 'MEDIO';
  description: string;
  rcCode?: string;
}

export interface Control {
  id: string;
  question: string;
  category: 'PREVENTIVO' | 'MITIGADOR';
}

export interface Worker {
  id: string;
  name: string;
  rut: string;
  isReady: boolean; // Declaración personal
  hasApprovedCourses: boolean; // Verificación automática del sistema
  supervisorValidated: boolean; // Revisión por jefatura
  role: string;
  certifications: string[];
}

export interface ARTData {
  workerName: string;
  location: string;
  selectedTasks: Task[];
  team: Worker[];
  controls: Record<string, boolean>;
  customTaskDescription?: string;
  step: number;
  // Nuevos campos de integridad de datos
  coords?: {
    latitude: number;
    longitude: number;
    accuracy: number;
  };
  division?: string;
  timestamp?: string;
}
