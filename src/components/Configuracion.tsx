import { useState, useEffect } from 'react';
import { Building2, MapPin, User, Briefcase, CheckCircle2, ShieldCheck, Bell, Lock, Upload, Eye, EyeOff, Info } from 'lucide-react';
import { motion } from 'motion/react';
import Tooltip from './Tooltip';

interface ConfiguracionProps {
  initialTab?: string;
}

export default function Configuracion({ initialTab = 'empresa' }: ConfiguracionProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Ferreteria', 'Construcción']);
  const [selectedPaymentMethods, setSelectedPaymentMethods] = useState<string[]>(['Transferencia', 'Pago Móvil']);

  const currentYear = new Date().getFullYear();

  const tabs = [
    { id: 'empresa', label: 'Empresa', icon: Building2 },
    { id: 'ubicacion', label: 'Ubicación', icon: MapPin },
    { id: 'contacto', label: 'Contacto', icon: User },
    { id: 'comercial', label: 'Comercial', icon: Briefcase },
    { id: 'suscripcion', label: 'Suscripción', icon: CheckCircle2 },
    { id: 'verificacion', label: 'Verificación', icon: ShieldCheck },
    { id: 'notificaciones', label: 'Notificaciones', icon: Bell },
    { id: 'seguridad', label: 'Seguridad', icon: Lock },
  ];

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const togglePaymentMethod = (method: string) => {
    setSelectedPaymentMethods(prev => 
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'empresa':
        return (
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div>
              <h3 className="text-lg font-bold text-dark-contrast">Información de la Empresa</h3>
              <p className="text-sm text-text-secondary">Datos principales de tu negocio</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
                <Building2 size={32} className="mb-1 opacity-50" />
              </div>
              <div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out mb-2">
                  <Upload size={16} />
                  Cambiar Logo
                </button>
                <p className="text-[10px] text-text-secondary">PNG, JPG hasta 5MB. <span className="text-primary font-medium">Visible en tu Vitrina.</span></p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Nombre Comercial * <Tooltip text="Este nombre aparecerá públicamente en tu Vitrina." />
                </label>
                <input type="text" defaultValue="Mi negocio" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Nombre Legal * <Tooltip text="Uso interno para facturación y verificación." />
                </label>
                <input type="text" defaultValue="Mi Empresa, C.A." className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  RIF * <Tooltip text="Documento de identidad fiscal." />
                </label>
                <div className="flex gap-2">
                  <select className="w-24 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                    <option>J</option>
                    <option>G</option>
                    <option>V</option>
                    <option>E</option>
                  </select>
                  <input type="text" defaultValue="12345678-9" className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Año de Fundación <Tooltip text="Se mostrará en tu Vitrina para generar confianza." />
                </label>
                <input 
                  type="number" 
                  defaultValue="2021" 
                  max={currentYear}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Sector * <Tooltip text="Categoría principal de tu empresa en la Vitrina." />
                </label>
                <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                  <option>Selecciona un sector</option>
                  <option>Construcción</option>
                  <option>Tecnología</option>
                  <option>Alimentos</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Tipo de Empresa <Tooltip text="Define tu rol en la cadena de suministro." />
                </label>
                <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                  <option>Selecciona un tipo</option>
                  <option>Fabricante</option>
                  <option>Distribuidor</option>
                  <option>Mayorista</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-dark-contrast flex items-center">
                Bio / Descripción <Tooltip text="Esta descripción se mostrará en la sección 'Sobre Nosotros' de tu Vitrina." />
              </label>
              <textarea 
                placeholder="Describe tu empresa, productos y servicios..." 
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-32 resize-none"
              />
            </div>
          </div>
        );
      case 'ubicacion':
        return (
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div>
              <h3 className="text-lg font-bold text-dark-contrast">Ubicación</h3>
              <p className="text-sm text-text-secondary">Dirección y cobertura de tu empresa</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Dirección Fiscal * <Tooltip text="No se mostrará completa públicamente, solo Ciudad y Estado." />
                </label>
                <textarea 
                  defaultValue="Av. Principal, Edificio..." 
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-24 resize-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast flex items-center">
                    Estado * <Tooltip text="Visible en tu Vitrina." />
                  </label>
                  <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                    <option>Barinas</option>
                    <option>Caracas</option>
                    <option>Miranda</option>
                    <option>Aragua</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast flex items-center">
                    Ciudad <Tooltip text="Visible en tu Vitrina." />
                  </label>
                  <input type="text" defaultValue="Maracay" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-dark-contrast flex items-center">
                    Cobertura Nacional <Tooltip text="Indica en tu Vitrina si haces envíos a todo el país." />
                  </h4>
                  <p className="text-xs text-text-secondary">¿Tu empresa opera en todo el país?</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all duration-300 ease-in-out peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        );
      case 'contacto':
        return (
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div>
              <h3 className="text-lg font-bold text-dark-contrast">Información de Contacto</h3>
              <p className="text-sm text-text-secondary">Persona y datos de contacto</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Persona Encargada * <Tooltip text="Nombre del contacto principal. (No es público)" />
                </label>
                <input type="text" defaultValue="Juan Pérez" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Cargo * <Tooltip text="Cargo de la persona encargada. (No es público)" />
                </label>
                <input type="text" defaultValue="Gerente de Ventas" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  WhatsApp * <Tooltip text="Número de contacto principal. (No es público)" />
                </label>
                <input type="text" defaultValue="+58 412 1234567" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast flex items-center">
                  Email Corporativo * <Tooltip text="Correo para notificaciones de la plataforma. (No es público)" />
                </label>
                <input type="email" defaultValue="contacto@empresa.com" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
              </div>
            </div>
          </div>
        );
      case 'comercial':
        return (
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div>
              <h3 className="text-lg font-bold text-dark-contrast">Perfil Comercial</h3>
              <p className="text-sm text-text-secondary">Información sobre tu actividad comercial</p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-dark-contrast flex items-center">
                Interés Principal * <Tooltip text="Define cómo interactúas en la plataforma." />
              </h4>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="interest" className="w-4 h-4 text-primary focus:ring-primary border-slate-300" />
                  <span className="text-sm font-medium text-dark-contrast">Comprar</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="interest" className="w-4 h-4 text-primary focus:ring-primary border-slate-300" />
                  <span className="text-sm font-medium text-dark-contrast">Vender</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="interest" defaultChecked className="w-4 h-4 text-primary focus:ring-primary border-slate-300" />
                  <span className="text-sm font-medium text-dark-contrast">Ambos</span>
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-dark-contrast flex items-center">
                Categorías de Interés <Tooltip text="Seleccionar las categorías adecuadas te ayudará a recibir mejores ofertas." />
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Alimentos', 'Automotriz', 'Embalaje', 'Ferreteria', 'IT', 'Legal', 'Logistica', 'Mantenimiento', 'Marketing', 'Oficina', 'Quimicos', 'RRHH', 'Salud', 'Seguridad', 'Textil'].map((cat) => (
                  <button 
                    key={cat} 
                    onClick={() => toggleCategory(cat)}
                    className={`px-4 py-2 border rounded-xl text-xs font-medium transition-colors duration-300 ease-in-out ${
                      selectedCategories.includes(cat) 
                        ? 'bg-primary border-primary text-dark-contrast' 
                        : 'border-slate-200 text-dark-contrast hover:border-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast">Tamaño de la Empresa</label>
                <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                  <option>Seleccionar tamaño</option>
                  <option>Micro</option>
                  <option>Pequeña</option>
                  <option>Mediana</option>
                  <option>Grande</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast">Volumen de Operaciones</label>
                <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                  <option>Seleccionar volumen</option>
                  <option>10 al mes</option>
                  <option>50 al mes</option>
                  <option>100 al mes</option>
                  <option>Más de 100 al mes</option>
                </select>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h4 className="text-sm font-bold text-dark-contrast">Confianza y Pagos</h4>
              <div className="space-y-4">
                <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-dark-contrast">Agente de Retención</h4>
                    <p className="text-xs text-text-secondary">¿Tu empresa es agente de retención de IVA?</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all duration-300 ease-in-out peer-checked:bg-primary"></div>
                  </label>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-dark-contrast flex items-center">
                      Trabajas con Crédito <Tooltip text="Se mostrará como una ventaja en tu Vitrina." />
                    </h4>
                    <p className="text-xs text-text-secondary">¿Ofreces o aceptas pagos a crédito?</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all duration-300 ease-in-out peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-dark-contrast flex items-center">
                Métodos de Pago Aceptados <Tooltip text="Indicar tus métodos de pago ayuda a que te lleguen mejores ofertas." />
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Criptomoneda', 'Efectivo', 'Pago Móvil', 'Tarjeta de Crédito', 'Tarjeta de Débito', 'Transferencia Bancaria', 'Zelle', 'PayPal'].map((method) => (
                  <button 
                    key={method} 
                    onClick={() => togglePaymentMethod(method)}
                    className={`px-4 py-2 border rounded-xl text-xs font-medium transition-colors duration-300 ease-in-out ${
                      selectedPaymentMethods.includes(method)
                        ? 'bg-primary border-primary text-dark-contrast'
                        : 'border-slate-200 text-dark-contrast hover:border-primary'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 'suscripcion':
        return (
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark-contrast">Plan Gratuito</h3>
                </div>
              </div>
              <button className="px-6 py-3 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-xl transition-all duration-300 ease-in-out text-sm">
                Actualizar a Premium
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-6">
                <h4 className="text-lg font-bold text-dark-contrast">Plan Gratuito</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> Perfil básico
                  </li>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> 5 mensajes por día
                  </li>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> 3 solicitudes activas
                  </li>
                </ul>
                <div className="pt-4">
                  <span className="text-3xl font-bold text-dark-contrast">$0</span>
                  <span className="text-text-secondary">/mes</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[32px] border-2 border-primary shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-6 relative">
                <div className="absolute top-6 right-6 bg-primary px-3 py-1 rounded-full text-[10px] font-bold text-dark-contrast uppercase tracking-wider">
                  Recomendado
                </div>
                <h4 className="text-lg font-bold text-dark-contrast">Plan Premium</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> Sello verificado
                  </li>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> Prioridad en búsquedas
                  </li>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> Catálogo activo ilimitado
                  </li>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> Chat ilimitado
                  </li>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 size={16} className="text-primary" /> Solicitudes ilimitadas
                  </li>
                </ul>
                <div className="pt-4">
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-dark-contrast">$25</span>
                    <span className="text-text-secondary mb-1">/mes</span>
                  </div>
                  <p className="text-xs text-green-600 font-medium mt-1">$240/año (20% descuento)</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'verificacion':
        return (
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div>
              <h3 className="text-lg font-bold text-dark-contrast">Estado de Verificación</h3>
              <p className="text-sm text-text-secondary">Documenta tu empresa para obtener el sello verificado</p>
            </div>

            <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl flex items-center gap-4 text-amber-700">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-bold">Estado: Pendiente</h4>
                <p className="text-xs mt-1">Sube los documentos requeridos para iniciar el proceso de verificación.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-dark-contrast">Documentos Requeridos</h4>
              
              <div className="border border-slate-100 rounded-2xl p-6 space-y-4">
                <div>
                  <h5 className="font-bold text-dark-contrast text-sm">RIF de la Empresa</h5>
                  <p className="text-xs text-text-secondary">Copia del registro de información fiscal</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out">
                  <Upload size={16} />
                  Cargar Documento
                </button>
              </div>

              <div className="border border-slate-100 rounded-2xl p-6 space-y-4">
                <div>
                  <h5 className="font-bold text-dark-contrast text-sm">Cédula del Representante</h5>
                  <p className="text-xs text-text-secondary">Cédula de identidad del representante legal</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out">
                  <Upload size={16} />
                  Cargar Documento
                </button>
              </div>

              <div className="border border-slate-100 rounded-2xl p-6 space-y-4">
                <div>
                  <h5 className="font-bold text-dark-contrast text-sm">Fotos del Local</h5>
                  <p className="text-xs text-text-secondary">Fotografías de tu establecimiento comercial</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-dark-contrast hover:bg-slate-50 transition-colors duration-300 ease-in-out">
                  <Upload size={16} />
                  Cargar Fotos
                </button>
              </div>
            </div>
          </div>
        );
      case 'notificaciones':
        return (
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div>
              <h3 className="text-lg font-bold text-dark-contrast">Preferencias de Notificaciones</h3>
              <p className="text-sm text-text-secondary">Configura cómo quieres recibir alertas</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-dark-contrast">Canales</h4>
              
              <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-dark-contrast">Email</h4>
                  <p className="text-xs text-text-secondary">Recibir notificaciones por correo</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all duration-300 ease-in-out peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-dark-contrast">Notificaciones Web</h4>
                  <p className="text-xs text-text-secondary">Alertas en el navegador</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all duration-300 ease-in-out peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-dark-contrast">WhatsApp</h4>
                  <p className="text-xs text-text-secondary">Recibir notificaciones por WhatsApp</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all duration-300 ease-in-out peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        );
      case 'seguridad':
        return (
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-[0_10px_30px_rgba(1,45,97,0.04)] space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Lock size={20} className="text-dark-contrast" />
                <h3 className="text-lg font-bold text-dark-contrast">Cambiar Contraseña</h3>
              </div>
              <p className="text-sm text-text-secondary">Asegúrate de usar una contraseña que no utilices en otros sitios.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark-contrast">Contraseña Actual</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    defaultValue="........" 
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-dark-contrast"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">Nueva Contraseña</label>
                  <div className="relative">
                    <input 
                      type={showNewPassword ? "text" : "password"} 
                      defaultValue="........" 
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                    />
                    <button 
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-dark-contrast"
                    >
                      {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark-contrast">Confirmar Nueva Contraseña</label>
                  <div className="relative">
                    <input 
                      type={showConfirmPassword ? "text" : "password"} 
                      defaultValue="........" 
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                    />
                    <button 
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-dark-contrast"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck size={16} className="text-slate-400" />
                  <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider">Requerimientos</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="w-4 text-center">×</span> Mínimo 8 caracteres
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="w-4 text-center">×</span> Solo caracteres alfanuméricos
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="w-4 text-center">×</span> Las contraseñas coinciden
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button className="px-6 py-3 bg-primary/50 text-dark-contrast/50 font-bold rounded-xl cursor-not-allowed text-sm">
                  Actualizar Contraseña
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-dark-contrast">Configuración</h2>
          <p className="text-text-secondary mt-1">Administra tu cuenta y preferencias</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:opacity-90 text-dark-contrast font-bold rounded-xl transition-all duration-300 ease-in-out shadow-[0_10px_30px_rgba(1,45,97,0.04)]">
          <Upload size={18} />
          Guardar Cambios
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-2 overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-2 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ease-in-out ${
                activeTab === tab.id 
                  ? 'bg-slate-50 text-dark-contrast shadow-[0_10px_30px_rgba(1,45,97,0.04)] border border-slate-100' 
                  : 'text-text-secondary hover:bg-slate-50 hover:text-dark-contrast'
              }`}
            >
              <tab.icon size={16} className={activeTab === tab.id ? 'text-dark-contrast' : 'text-slate-400'} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {renderContent()}
      </motion.div>
    </div>
  );
}
