import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Briefcase, ArrowLeft, UploadCloud, CheckCircle2, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

const VENEZUELA_STATES = [
  {
    "estado": "Amazonas",
    "municipios": ["Alto Orinoco", "Atabapo", "Atures", "Autana", "Manapiare", "Maroa", "Río Negro"]
  },
  {
    "estado": "Anzoátegui",
    "municipios": ["Anaco", "Aragua", "Bolívar", "Bruzual", "Cajigal", "Carvajal", "Diego Bautista Urbaneja", "Freites", "Guanipa", "Guanta", "Independencia", "Libertad", "McGregor", "Miranda", "Monagas", "Peñalver", "Píritu", "San Juan de Capistrano", "Santa Ana", "Simón Rodríguez", "Sotillo"]
  },
  {
    "estado": "Apure",
    "municipios": ["Achaguas", "Biruaca", "Muñoz", "Páez", "Pedro Camejo", "Rómulo Gallegos", "San Fernando"]
  },
  {
    "estado": "Aragua",
    "municipios": ["Bolívar", "Camatagua", "Francisco Linares Alcántara", "Girardot", "José Ángel Lamas", "José Félix Ribas", "José Rafael Revenga", "Libertador", "Mario Briceño Iragorry", "Ocumare de la Costa de Oro", "San Casimiro", "San Sebastián", "Santiago Mariño", "Sucre", "Tovar", "Urdaneta", "Zamora"]
  },
  {
    "estado": "Barinas",
    "municipios": ["Alberto Arvelo Torrealba", "Andrés Eloy Blanco", "Antonio José de Sucre", "Arismendi", "Barinas", "Bolívar", "Cruz Paredes", "Ezequiel Zamora", "Obispos", "Pedraza", "Rojas", "Sosa"]
  },
  {
    "estado": "Bolívar",
    "municipios": ["Angostura del Orinoco", "Caroní", "Cedeño", "El Callao", "Gran Sabana", "Piar", "Roscio", "Sifontes", "Sucre", "Padre Pedro Chien", "Bolivariano Angostura"]
  },
  {
    "estado": "Carabobo",
    "municipios": ["Bejuma", "Carlos Arvelo", "Diego Ibarra", "Guacara", "Juan José Mora", "Libertador", "Los Guayos", "Miranda", "Montalbán", "Naguanagua", "Puerto Cabello", "San Diego", "San Joaquín", "Valencia"]
  },
  {
    "estado": "Cojedes",
    "municipios": ["Anzoátegui", "Ezequiel Zamora", "Girardot", "Lima Blanco", "Pao de San Juan Bautista", "Ricaurte", "Rómulo Gallegos", "Tinaco", "Tinaquillo"]
  },
  {
    "estado": "Delta Amacuro",
    "municipios": ["Antonio Díaz", "Casacoima", "Pedernales", "Tucupita"]
  },
  {
    "estado": "Distrito Capital",
    "municipios": ["Libertador"]
  },
  {
    "estado": "Falcón",
    "municipios": ["Acosta", "Bolívar", "Buchivacoa", "Cacique Manaure", "Carirubana", "Colina", "Dabajuro", "Democracia", "Falcón", "Federación", "Jacura", "Los Taques", "Mauroa", "Miranda", "Monseñor Iturriza", "Palmasola", "Petit", "Píritu", "San Francisco", "Silva", "Sucre", "Tocópero", "Unión", "Urumaco", "Zamora"]
  },
  {
    "estado": "Guárico",
    "municipios": ["Camaguán", "Chaguaramas", "El Socorro", "Francisco de Miranda", "José Félix Ribas", "José Tadeo Monagas", "Juan Germán Roscio", "Julián Mellado", "Las Mercedes", "Leonardo Infante", "Ortiz", "Pedro Zaraza", "San Gerónimo de Guayabal", "San José de Guaribe", "Santa María de Ipire"]
  },
  {
    "estado": "La Guaira",
    "municipios": ["Vargas"]
  },
  {
    "estado": "Lara",
    "municipios": ["Andrés Eloy Blanco", "Crespo", "Iribarren", "Jiménez", "Morán", "Palavecino", "Simón Planas", "Torres", "Urdaneta"]
  },
  {
    "estado": "Mérida",
    "municipios": ["Alberto Adriani", "Andrés Bello", "Antonio Pinto Salinas", "Aricagua", "Arzobispo Chacón", "Campo Elías", "Caracciolo Parra Olmedo", "Cardenal Quintero", "Guaraque", "Julio César Salas", "Justo Briceño", "Libertador", "Miranda", "Obispo Ramos de Lora", "Padre Noguera", "Pueblo Llano", "Rangel", "Rivas Dávila", "Santos Marquina", "Sucre", "Tovar", "Tulio Febres Cordero", "Zea"]
  },
  {
    "estado": "Miranda",
    "municipios": ["Acevedo", "Andrés Bello", "Baruta", "Brión", "Buroz", "Carrizal", "Chacao", "Cristóbal Rojas", "El Hatillo", "Guaicaipuro", "Independencia", "Lander", "Los Salias", "Páez", "Paz Castillo", "Pedro Gual", "Plaza", "Simón Bolívar", "Sucre", "Urdaneta", "Zamora"]
  },
  {
    "estado": "Monagas",
    "municipios": ["Acosta", "Aguasay", "Bolívar", "Caripe", "Cedeño", "Ezequiel Zamora", "Libertador", "Maturín", "Piar", "Punceres", "Santa Bárbara", "Sotillo", "Uracoa"]
  },
  {
    "estado": "Nueva Esparta",
    "municipios": ["Antolín del Campo", "Arismendi", "Díaz", "García", "Gómez", "Maneiro", "Marcano", "Mariño", "Península de Macanao", "Tubores", "Villalba"]
  },
  {
    "estado": "Portuguesa",
    "municipios": ["Agua Blanca", "Araure", "Esteller", "Guanare", "Guanarito", "Monseñor José Vicente de Unda", "Ospino", "Páez", "Papelón", "San Genaro de Boconoíto", "San Rafael de Onoto", "Santa Rosalía", "Sucre", "Turén"]
  },
  {
    "estado": "Sucre",
    "municipios": ["Andrés Eloy Blanco", "Andrés Mata", "Arismendi", "Benítez", "Bermúdez", "Bolívar", "Cajigal", "Cruz Salmerón Acosta", "Libertador", "Mariño", "Mejía", "Montes", "Ribero", "Sucre", "Valdéz"]
  },
  {
    "estado": "Táchira",
    "municipios": ["Andrés Bello", "Antonio Rómulo Costa", "Ayacucho", "Bolívar", "Cárdenas", "Córdoba", "Fernández Feo", "Francisco de Miranda", "García de Hevia", "Guásimos", "Independencia", "Jáuregui", "José María Vargas", "Junín", "Libertad", "Libertador", "Lobatera", "Michelena", "Panamericano", "Pedro María Ureña", "Rafael Urdaneta", "Samuel Darío Maldonado", "San Cristóbal", "San Judas Tadeo", "Seboruco", "Simón Rodríguez", "Sucre", "Torbes", "Uribante"]
  },
  {
    "estado": "Trujillo",
    "municipios": ["Andrés Bello", "Boconó", "Bolívar", "Candelaria", "Carache", "Escuque", "José Felipe Márquez Cañizales", "Juan Vicente Campo Elías", "La Ceiba", "Miranda", "Monte Carmelo", "Motatán", "Pampán", "Pampanito", "Rafael Rangel", "San Rafael de Carvajal", "Sucre", "Trujillo", "Urdaneta", "Valera"]
  },
  {
    "estado": "Yaracuy",
    "municipios": ["Aristides Bastidas", "Bolívar", "Bruzual", "Cocorote", "Independencia", "José Antonio Páez", "La Trinidad", "Manuel Monge", "Nirgua", "Peña", "San Felipe", "Sucre", "Urachiche", "Veroes"]
  },
  {
    "estado": "Zulia",
    "municipios": ["Almirante Padilla", "Baralt", "Cabimas", "Catatumbo", "Colón", "Francisco Javier Pulgar", "Guajira", "Jesús Enrique Lossada", "Jesús María Semprún", "La Cañada de Urdaneta", "Lagunillas", "Machiques de Perijá", "Mara", "Maracaibo", "Miranda", "Rosario de Perijá", "San Francisco", "Santa Rita", "Simón Bolívar", "Sucre", "Valmore Rodríguez"]
  }
];

interface RequestQuoteWizardProps {
  onBack: () => void;
  onSubmit: () => void;
}

type RequestType = 'producto' | 'servicio' | null;

export default function RequestQuoteWizard({ onBack, onSubmit }: RequestQuoteWizardProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [requestType, setRequestType] = useState<RequestType>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    unit: '',
    description: '',
    state: '',
    municipality: '',
    paymentTerms: '',
    deadline: '',
  });

  const handleTypeSelect = (type: RequestType) => {
    setRequestType(type);
    setStep(2);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      if (name === 'state') {
        newData.municipality = ''; // Reset municipality when state changes
      }
      return newData;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate required fields here
    console.log('Form submitted:', { type: requestType, ...formData });
    toast.success('Solicitud enviada correctamente');
    onSubmit();
  };

  const selectedStateData = VENEZUELA_STATES.find(s => s.estado === formData.state);
  const municipalities = selectedStateData ? selectedStateData.municipios : [];
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header & Progress */}
      <div className="mb-10">
        <button 
          onClick={step === 1 ? onBack : () => setStep(1)}
          className="flex items-center gap-2 text-text-secondary hover:text-dark-contrast transition-colors duration-300 ease-in-out font-bold text-sm mb-6"
        >
          <ArrowLeft size={18} />
          <span>{step === 1 ? 'Volver' : 'Atrás'}</span>
        </button>

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black text-dark-contrast">Solicitar Cotización</h2>
          
          {/* Progress Indicator */}
          <div className="flex items-center gap-3">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
              step >= 1 ? 'bg-primary text-dark-contrast' : 'bg-slate-100 text-slate-400'
            }`}>
              1
            </div>
            <div className={`w-12 h-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-slate-100'}`} />
            <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
              step >= 2 ? 'bg-primary text-dark-contrast' : 'bg-slate-100 text-slate-400'
            }`}>
              2
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-dark-contrast text-center mb-8">¿Qué necesitas cotizar?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => handleTypeSelect('producto')}
                className="group relative bg-white p-8 rounded-[32px] border-2 border-slate-100 hover:border-primary transition-all duration-300 ease-in-out text-left overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <Package size={32} />
                </div>
                <h4 className="text-2xl font-bold text-dark-contrast mb-2">Producto</h4>
                <p className="text-text-secondary leading-relaxed">Bienes físicos, materiales, equipos o insumos tangibles.</p>
              </button>

              <button
                onClick={() => handleTypeSelect('servicio')}
                className="group relative bg-white p-8 rounded-[32px] border-2 border-slate-100 hover:border-blue-500 transition-all duration-300 ease-in-out text-left overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                  <Briefcase size={32} />
                </div>
                <h4 className="text-2xl font-bold text-dark-contrast mb-2">Servicio</h4>
                <p className="text-text-secondary leading-relaxed">Trabajos intangibles, consultorías, mantenimiento o proyectos.</p>
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white p-8 md:p-10 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)]"
          >
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  requestType === 'producto' ? 'bg-primary/10 text-primary' : 'bg-blue-50 text-blue-500'
                }`}>
                  {requestType === 'producto' ? <Package size={20} /> : <Briefcase size={20} />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark-contrast">
                    Detalles del {requestType === 'producto' ? 'Producto' : 'Servicio'}
                  </h3>
                  <button 
                    onClick={() => setStep(1)}
                    className="text-xs font-bold text-blue-600 hover:underline mt-1"
                  >
                    Cambiar tipo
                  </button>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">
                    Nombre del {requestType === 'producto' ? 'Producto' : 'Servicio'} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={`Ej. ${requestType === 'producto' ? 'Cabillas de 1/2"' : 'Mantenimiento de Aires'}`}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">
                    Categoría <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                  >
                    <option value="">Selecciona una categoría</option>
                    <option value="construccion">Construcción</option>
                    <option value="tecnologia">Tecnología</option>
                    <option value="servicios">Servicios Generales</option>
                  </select>
                </div>
              </div>

              {/* Quantity & Unit (Only for Product) */}
              {requestType === 'producto' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">
                      Cantidad <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      required
                      min="1"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      placeholder="Ej. 100"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-dark-contrast">
                      Unidad de Medida <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="unit"
                      required
                      value={formData.unit}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                    >
                      <option value="">Selecciona una unidad</option>
                      <option value="unidades">Unidades</option>
                      <option value="kg">Kilogramos (kg)</option>
                      <option value="litros">Litros (L)</option>
                      <option value="metros">Metros (m)</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">
                    Estado de {requestType === 'producto' ? 'Entrega' : 'Ejecución'} <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                  >
                    <option value="">Selecciona un estado</option>
                    {VENEZUELA_STATES.map(s => (
                      <option key={s.estado} value={s.estado}>{s.estado}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">
                    Municipio <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="municipality"
                    required
                    disabled={!formData.state}
                    value={formData.municipality}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">{formData.state ? 'Selecciona un municipio' : 'Selecciona un estado primero'}</option>
                    {municipalities.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Terms & Deadline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">
                    Condiciones de Pago Esperadas <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="paymentTerms"
                    required
                    value={formData.paymentTerms}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out"
                  >
                    <option value="">Selecciona una condición</option>
                    <option value="Contado">Contado</option>
                    <option value="Crédito a 15 días">Crédito a 15 días</option>
                    <option value="Crédito a 30 días">Crédito a 30 días</option>
                    <option value="Crédito a 60 días">Crédito a 60 días</option>
                    <option value="Anticipado">Anticipado</option>
                    <option value="Negociable">Negociable</option>
                    <option value="Pago Mixto (Divisas / Bs)">Pago Mixto (Divisas / Bs)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">
                    Fecha Límite para Recibir Ofertas <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="deadline"
                      required
                      min={today}
                      value={formData.deadline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60 hover:[&::-webkit-calendar-picker-indicator]:opacity-100"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast">
                  {requestType === 'producto' ? 'Descripción Detallada' : 'Descripción del Proyecto'} <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe con el mayor detalle posible lo que necesitas..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-300 ease-in-out h-32 resize-none"
                />
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast">Archivos Adjuntos</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-primary hover:bg-primary/5 transition-colors duration-300 ease-in-out cursor-pointer">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
                    <UploadCloud size={24} />
                  </div>
                  <p className="text-sm font-bold text-dark-contrast mb-1">Haz clic o arrastra tus archivos aquí</p>
                  <p className="text-xs text-text-secondary">PDF, JPG, PNG o Excel (Máx. 10MB)</p>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 font-bold text-text-secondary hover:bg-slate-50 rounded-xl transition-colors duration-300 ease-in-out"
                >
                  Atrás
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-primary text-dark-contrast font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <CheckCircle2 size={18} />
                  Enviar Solicitud
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
