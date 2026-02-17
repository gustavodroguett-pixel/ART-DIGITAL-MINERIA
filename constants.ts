
import { Task, Control } from './types';

export const PREDEFINED_TASKS: Task[] = [
  { id: 'rc1', rcCode: 'RC01', name: 'Contacto con Energía Eléctrica', icon: 'fa-bolt', riskLevel: 'CRÍTICO', description: 'Intervención o cercanía a sistemas eléctricos.' },
  { id: 'rc2', rcCode: 'RC02', name: 'Caída de Personas desde Altura', icon: 'fa-ladder-water', riskLevel: 'CRÍTICO', description: 'Trabajos sobre 1.8 metros.' },
  { id: 'rc3', rcCode: 'RC03', name: 'Operación de Equipo Pesado', icon: 'fa-tractor', riskLevel: 'CRÍTICO', description: 'Interacción con maquinaria de gran tonelaje.' },
  { id: 'rc4', rcCode: 'RC04', name: 'Vehículos Livianos', icon: 'fa-car-side', riskLevel: 'ALTO', description: 'Tránsito y transporte en camionetas o furgones.' },
  { id: 'rc5', rcCode: 'RC05', name: 'Atrapamiento', icon: 'fa-gears', riskLevel: 'CRÍTICO', description: 'Partes móviles de máquinas y equipos.' },
  { id: 'rc6', rcCode: 'RC06', name: 'Incendio', icon: 'fa-fire', riskLevel: 'CRÍTICO', description: 'Presencia de materiales combustibles o inflamables.' },
  { id: 'rc7', rcCode: 'RC07', name: 'Sustancias Peligrosas', icon: 'fa-flask-vial', riskLevel: 'ALTO', description: 'Contacto con ácidos, reactivos o químicos.' },
  { id: 'rc8', rcCode: 'RC08', name: 'Explosivos y Tronaduras', icon: 'fa-burst', riskLevel: 'CRÍTICO', description: 'Manejo y detonación de explosivos.' },
  { id: 'rc9', rcCode: 'RC09', name: 'Izaje', icon: 'fa-crane', riskLevel: 'CRÍTICO', description: 'Movimiento de cargas suspendidas.' },
  { id: 'rc10', rcCode: 'RC10', name: 'Guardianes y Protecciones', icon: 'fa-shield-halved', riskLevel: 'ALTO', description: 'Falta o retiro de protecciones fijas.' },
  { id: 'rc11', rcCode: 'RC11', name: 'Control de Terreno', icon: 'fa-mountain', riskLevel: 'CRÍTICO', description: 'Caída de rocas o colapsos de talud.' },
  { id: 'rc12', rcCode: 'RC12', name: 'Espacios Confinados', icon: 'fa-door-closed', riskLevel: 'CRÍTICO', description: 'Atmósferas peligrosas o acceso restringido.' },
  { id: 'rc13', rcCode: 'RC13', name: 'Manejo de Cargas', icon: 'fa-box-archive', riskLevel: 'MEDIO', description: 'Levantamiento manual de materiales.' },
  { id: 'rc14', rcCode: 'RC14', name: 'Operaciones Ferroviarias', icon: 'fa-train', riskLevel: 'CRÍTICO', description: 'Transporte de mineral vía férrea.' },
  { id: 'rc15', rcCode: 'RC15', name: 'Correas Transportadoras', icon: 'fa-ellipsis', riskLevel: 'CRÍTICO', description: 'Operación y limpieza de cintas.' },
  { id: 'rc16', rcCode: 'RC16', name: 'Estallido de Roca', icon: 'fa-hill-rockslide', riskLevel: 'CRÍTICO', description: 'Liberación violenta de energía en roca.' },
  { id: 'rc17', rcCode: 'RC17', name: 'Proyección de Partículas', icon: 'fa-shards', riskLevel: 'MEDIO', description: 'Uso de esmeriles o corte de metales.' },
  { id: 'rc18', rcCode: 'RC18', name: 'Alta Presión', icon: 'fa-gauge-high', riskLevel: 'ALTO', description: 'Sistemas neumáticos e hidráulicos.' },
  { id: 'rc19', rcCode: 'RC19', name: 'Radiaciones Ionizantes', icon: 'fa-circle-radiation', riskLevel: 'ALTO', description: 'Fuentes radiactivas y densímetros.' },
  { id: 'rc20', rcCode: 'RC20', name: 'Fatiga y Somnolencia', icon: 'fa-bed', riskLevel: 'ALTO', description: 'Estado de alerta del operador.' },
  { id: 'rc21', rcCode: 'RC21', name: 'Agentes Químicos / Polvo', icon: 'fa-mask-face', riskLevel: 'MEDIO', description: 'Exposición a sílice o neblinas ácidas.' },
  { id: 'rc22', rcCode: 'RC22', name: 'Condiciones Climáticas', icon: 'fa-cloud-showers-heavy', riskLevel: 'MEDIO', description: 'Tormentas eléctricas o nieve.' },
  { id: 'rc23', rcCode: 'RC23', name: 'Herramientas Manuales', icon: 'fa-hammer', riskLevel: 'MEDIO', description: 'Uso de martillos, llaves y herramientas.' },
  { id: 'rc24', rcCode: 'RC24', name: 'Gases Comprimidos', icon: 'fa-bottle-water', riskLevel: 'ALTO', description: 'Cilindros de oxígeno y acetileno.' },
  { id: 'rc25', rcCode: 'RC25', name: 'Excavaciones', icon: 'fa-trowel-bricks', riskLevel: 'ALTO', description: 'Zanjas y excavaciones abiertas.' },
  { id: 'rc26', rcCode: 'RC26', name: 'Aluviones / Inundaciones', icon: 'fa-house-flood-water', riskLevel: 'ALTO', description: 'Crecidas de ríos o fallas de tranques.' },
  { id: 'rc27', rcCode: 'RC27', name: 'Arco Eléctrico', icon: 'fa-plug-circle-bolt', riskLevel: 'CRÍTICO', description: 'Explosión por falla en celdas de media tensión.' },
  { id: 'rc28', rcCode: 'RC28', name: 'Fallas Estructurales', icon: 'fa-building-circle-exclamation', riskLevel: 'CRÍTICO', description: 'Colapso de naves o estructuras metálicas.' }
];

export const MOCK_CONTROLS: Control[] = [
  { id: 'c1', category: 'PREVENTIVO', question: '¿Cuenta con la segregación y señalización del área de trabajo?' },
  { id: 'c2', category: 'PREVENTIVO', question: '¿El personal cuenta con la capacitación y autorización vigente?' },
  { id: 'c3', category: 'PREVENTIVO', question: '¿Se han verificado las herramientas y equipos antes de iniciar?' },
  { id: 'c4', category: 'MITIGADOR', question: '¿Se encuentra disponible y operativo el plan de emergencia?' },
  { id: 'c5', category: 'MITIGADOR', question: '¿El personal cuenta con los elementos de protección personal específicos?' }
];
