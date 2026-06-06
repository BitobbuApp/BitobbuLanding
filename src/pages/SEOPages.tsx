import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SolucionesPage, PlataformaPage } from '../components/PageLayouts';
import { Network, Handshake, Store, Factory, Users, MessageCircle, FileText, CheckCircle2, TrendingUp, Search, Briefcase, Plus, Bell, LayoutDashboard } from 'lucide-react';

const withMeta = (Component: React.ComponentType<any>, metaTitle: string, metaDescription: string) => {
  return (props: any) => (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
      </Helmet>
      <Component {...props} />
    </>
  );
};

// 1. Emprendedores
export const EmprendedoresPage = withMeta(() => (
  <SolucionesPage
    badge="Para Emprendedores"
    h1="Tu negocio merece proveedores reales. Bitobbu te los conecta."
    heroText="Encuentra proveedores mayoristas serios, negocia en condiciones justas y haz crecer tu negocio desde el día uno."
    ctaText="Crear mi cuenta en Bitobbu"
    ctaLink="/proveedores"
    problemaH2="El problema que frena a todo emprendedor venezolano"
    problemaText="Empezar un negocio en Venezuela es difícil. No por falta de ideas ni de ganas, sino por una razón concreta: no sabes dónde conseguir proveedores serios. Preguntas en grupos de WhatsApp, pides referencias, visitas depósitos sin dirección clara, y al final terminas pagando más de lo que deberías por menos de lo que necesitas. Eso no es un problema tuyo. Es un problema del mercado. Y Bitobbu existe para resolverlo."
    solucionH2="Lo que Bitobbu hace por ti desde el primer día"
    solucionCards={[
      { title: "Acceso a proveedores verificados", description: "Olvídate de intermediarios. El directorio de proveedores está abierto: reseñas, calificaciones, ubicación y sector.", icon: Users },
      { title: "Cotiza sin hacer llamadas", description: "¿Necesitas 200 unidades? Publícalo. Los proveedores que tienen ese producto te envían sus ofertas directamente.", icon: FileText },
      { title: "Negocia en condiciones justas", description: "Sistema de negociación integrado donde puedes conversar, proponer términos y llegar a acuerdos sin salir de Bitobbu.", icon: Handshake }
    ]}
    cierreH2="Emprender bien no es suerte. Es tener las herramientas correctas."
    cierreText="Bitobbu te da acceso al mismo ecosistema de proveedores que antes solo era accesible para empresas establecidas."
  />
), "Bitobbu para Emprendedores | Proveedores Confiables en Venezuela", "Encuentra proveedores mayoristas serios, negocia en condiciones justas y haz crecer tu negocio desde el día uno. Bitobbu es el marketplace B2B que necesitas.");

// 2. Mayoristas
export const MayoristasPage = withMeta(() => (
  <SolucionesPage
    badge="Para Mayoristas"
    h1="Más compradores. Menos intermediarios. Más ventas."
    heroText="Llega a más compradores calificados sin intermediarios. Bitobbu es tu canal de ventas B2B en Venezuela."
    ctaText="Registrar mi empresa en Bitobbu"
    ctaLink="/proveedores"
    problemaH2="Tu producto merece llegar a quienes lo necesitan"
    problemaText="Como mayorista, tú tienes el inventario. Tú tienes los precios. Tú tienes la capacidad. Lo que te falta es un canal que te conecte directamente con compradores calificados que estén listos para hacer pedidos reales. Ese canal es Bitobbu."
    solucionH2="Un canal de ventas B2B que trabaja por ti"
    solucionCards={[
      { title: "Visibilidad permanente", description: "Tu catálogo vive en la plataforma 24/7. Emprendedores y empresas que buscan lo que ofreces te encuentran.", icon: Store },
      { title: "Recibe solicitudes de cotización", description: "Cuando un comprador necesita lo que tú vendes, Bitobbu te notifica. Respondes con tu oferta y ganas.", icon: Search },
      { title: "Cierra acuerdos directamente", description: "El sistema de negociación integrado te permite conversar y construir relaciones sin intermediarios que distorsionen el precio.", icon: CheckCircle2 }
    ]}
    cierreH2="Crecer en ventas no significa trabajar el doble"
    cierreText="Significa trabajar de forma más inteligente. Bitobbu automatiza la parte más costosa de vender al mayor: conseguir compradores."
  />
), "Mayoristas en Venezuela | Vende Más con Bitobbu B2B", "Llega a más compradores calificados sin intermediarios. Bitobbu es tu canal de ventas B2B en Venezuela: visibilidad, eficiencia y pedidos reales.");

// 3. Importadores
export const ImportadoresPage = withMeta(() => (
  <SolucionesPage
    badge="Para Importadores"
    h1="Manejas volúmenes. Te traemos a los compradores que lo justifican."
    heroText="Bitobbu cambia la ecuación conectando tu volumen de importación con compradores calificados a nivel nacional."
    ctaText="Registrar mi empresa como importador"
    ctaLink="/proveedores"
    problemaH2="El reto del importador: colocar mercancía rápido y bien"
    problemaText="Importar tiene costos fijos altos. Cada día que la mercancía no se mueve, ese costo crece. El proceso tradicional de conseguir compradores —llamadas, redes de contacto— es lento e impredecible. Bitobbu cambia eso dándote exposición inmediata a la demanda correcta."
    solucionH2="Eficiencia en cada paso del proceso comercial"
    solucionCards={[
      { title: "Compradores en tu nicho", description: "La plataforma conecta tu oferta con compradores activos que publican sus necesidades abiertamente.", icon: Users },
      { title: "Cotización estructurada", description: "Recibes notificaciones de nuevos requerimientos. Las presentas y el proceso es limpio y documentado.", icon: FileText },
      { title: "Negociación directa", description: "Acuerdas condiciones, defines mínimos y cierras volumen dentro del chat de negociaciones oficial.", icon: Handshake }
    ]}
    cierreH2="Más rotación. Menos tiempo sin vender."
    cierreText="Un importador que vende rápido es un importador que puede importar más. Bitobbu acelera tu ciclo comercial."
  />
), "Importadores en Venezuela | Canal B2B Eficiente | Bitobbu", "Conecta con compradores calificados, gestiona cotizaciones y cierra más negocios sin fricción. Bitobbu es el canal B2B que necesita tu operación.");

// 4. Fábricas
export const FabricasPage = withMeta(() => (
  <SolucionesPage
    badge="Para Fábricas"
    h1="Tu fábrica produce. Bitobbu coloca tu producción."
    heroText="No dependas solo de esquemas de calle; tu fábrica necesita una distribución digital B2B de alcance completo."
    ctaText="Digitaliza tu canal B2B hoy"
    ctaLink="/proveedores"
    problemaH2="La fábrica que no distribuye en canales digitales, cede terreno"
    problemaText="El canal de distribución tradicional tiene límites claros: depende de relaciones personales, vendedores y visitas físicas. Bitobbu es el complemento digital que tu fábrica necesita para llegar a más compradores a un costo de adquisición menor."
    solucionH2="Distribución diseñada para el fabricante"
    solucionCards={[
      { title: "Condiciones de fábrica claras", description: "Publicas productos con cantidad mínima, rango de descuento, precio por volumen y tiempos de entrega.", icon: Briefcase },
      { title: "Alianzas a largo plazo", description: "Se fomenta mucho más que la compra puntual: estableces contratos de volumen y distribución.", icon: Handshake },
      { title: "Visibilidad a nivel nacional", description: "No necesitas una fuerza gigantesca en calle para llegar a compradores de distintos estados. Bitobbu trabaja por ti.", icon: LayoutDashboard }
    ]}
    cierreH2="Producir bien es la mitad del trabajo. La otra es vender mejor."
    cierreText="Bitobbu te da la infraestructura para liderar ambas variables comercialmente."
  />
), "Fábricas en Venezuela | Canal B2B Digital | Bitobbu", "Coloca tu producción, establece mínimos de compra y construye acuerdos comerciales duraderos con el canal B2B de Bitobbu.");

// 5. Cotizaciones
export const CotizacionesPage = withMeta(() => (
  <PlataformaPage
    badge="Módulo: Cotizaciones"
    h1="El mejor precio no se busca. Llega a ti."
    heroText="Miles de cotizaciones en un solo panel para que puedas comparar, filtrar y decidir qué proveedor es el correcto con un solo vistazo."
    ctaText="Cotizar ahora en Bitobbu"
    ctaLink="/proveedores"
    problemaH2="¿Cuánto tiempo pierdes intentando comparar opciones B2B?"
    problemaText="Piensa en la última vez que necesitaste conseguir mercancía al mayor. ¿Cuántas llamadas hiciste? ¿Cuántas veces un precio cambió porque las condiciones no estaban escritas? Bitobbu estructura las cotizaciones de modo que cada proveedor proponga y tú simplemente evalúes el mejor costo-beneficio."
    solucionH2="Así funciona el sistema de cotizaciones"
    solucionCards={[
      { title: "1. Publicas lo que requieres", description: "Solicitas cantidad y plazos de un rubro; y nuestro algoritmo lo muestra a proveedores aptos listos para surtirte.", icon: Plus },
      { title: "2. Recibes propuestas reales", description: "Los proveedores envían propuestas con datos fijos documentados. Sin 'precios al privado', toda tu tabla comparativa se autogenera.", icon: Bell },
      { title: "3. Eliges con confianza y data", description: "Compara garantías, precios finales y el rating de cada proveedor antes de cerrar.", icon: TrendingUp }
    ]}
    cierreH2="La forma superlativa de comprar B2B en Venezuela."
    cierreText="Solo ofertas registradas de proveedores reales compitiendo por ganar tu negocio."
  />
), "Cotizaciones B2B en Venezuela | Sistema Inteligente | Bitobbu", "Publica lo que necesitas y recibe cotizaciones de múltiples proveedores. Compara en una tabla y elige la mejor oferta. Así es Bitobbu.");

// 6. Proveedores
export const PlataformaProveedoresPage = withMeta(() => (
  <PlataformaPage
    badge="Directorio B2B"
    h1="Encuentra el proveedor ideal. Cero riesgos."
    heroText="Descubre cientos de fabricantes y mayoristas con el que sí quieres asociarte y cuyo inventario encaja con tu proyecto."
    ctaText="Ver proveedores en Bitobbu"
    ctaLink="/proveedores"
    problemaH2="El riesgo enorme de trabajar con empresas B2B no verificadas"
    problemaText="Pagar por adelantado a alguien que no entrega no tiene por qué ocurrir. El miedo a mercancía dudosa o proveedores efímeros termina limitando tus capacidades. El Directorio de Bitobbu asegura que verifiques con base en la reputación que ese usuario le ha prestado a otros miembros reales."
    solucionH2="Data validada antes de tu primer pago"
    solucionCards={[
      { title: "Calificaciones reales", description: "Consulta experiencias pasadas, métricas de retención y fiabilidad de cada actor que oferta en la web.", icon: CheckCircle2 },
      { title: "Radiografía institucional", description: "Encuentra la ubicación, la vertical oficial, el estado de despacho y sus licencias si aplican.", icon: LayoutDashboard },
      { title: "Filtros paramétricos", description: "Localiza la mejor coincidencia ordenando por locación o score de calidad de atención.", icon: Search }
    ]}
    cierreH2="El Hub de confianza definitivo para los comercios venezolanos."
    cierreText="Crea alianzas sabiendo quién está del otro lado del país. Cero fraude, mejores empresas."
  />
), "Directorio de Proveedores Venezuela | Verificados | Bitobbu", "Encuentra proveedores mayoristas con reseñas, calificaciones, sector y ubicación. El directorio B2B más confiable de Venezuela está en Bitobbu.");

// 7. Negociaciones
export const NegociacionesPage = withMeta(() => (
  <PlataformaPage
    badge="Módulo: Negociaciones"
    h1="Acuerdos en firme, sin ruido de intermediarios"
    heroText="Una sala de chat corporizada y un tracker de negociaciones que le da estructura a las variables que de verdad importan."
    ctaText="Acceder a negociaciones"
    ctaLink="/proveedores"
    problemaH2="El WhatsApp arruina el seguimiento comercial"
    problemaText="Precios que saltan porque 'no me fijé', condiciones que nadie grabó y archivos de inventario desaparecidos. La gestión conversacional sin un marco transaccional es la razón superior de que pymes pierdan dinero de un hilo."
    solucionH2="Construido para que las cifras no se dispersen"
    solucionCards={[
      { title: "Chat con entorno B2B", description: "Sin salirte del pedido que estabas validando, el chat carga el detalle comercial para referencias inmediatas.", icon: MessageCircle },
      { title: "Variables dinámicas integradas", description: "Planteas un acuerdo, se genera un botón, y ambas partes aceptan con su rating de por medio. Todo o nada.", icon: Handshake },
      { title: "Histórico a prueba de balas", description: "Registro perenne; el año que viene podrás verificar a 3 clicks qué y cómo se firmó la venta del semestre pasado.", icon: CheckCircle2 }
    ]}
    cierreH2="Aquí termina tu desorden operativo."
    cierreText="Toda solicitud y cotización desemboca en acuerdos concretos. Eso es Bitobbu."
  />
), "Negociaciones B2B en Venezuela | Chat Integrado | Bitobbu", "Conversa, negocia y cierra acuerdos directamente en la plataforma. El sistema de negociaciones de Bitobbu es donde los negocios se hacen en serio.");

// 8. Marketplace
export const MarketplacePage = withMeta(() => (
  <PlataformaPage
    badge="Módulo: Marketplace B2B"
    h1="El surtido más grande, para quienes compran al mayor."
    heroText="Una vitrina digital enorme donde todas tus búsquedas industriales y comerciales obtienen resultado inmediato."
    ctaText="Ir al Marketplace"
    ctaLink="/proveedores"
    problemaH2="Las compras al por mayor son ineficientes por naturaleza"
    problemaText="No hay un solo lugar para buscar 'Bobinas de papel corrugado 30kg' y obtener diez fábricas. Tradicionalmente vas de Instagram a Google y al final te contentas con lo primero que aparece, usualmente el más caro."
    solucionH2="El Marketplace resolutivo de Venezuela"
    solucionCards={[
      { title: "Surtido expuesto 24/7", description: "Todos los catálogos condensados. Categorías profundas para que consigas las piezas y el volumen necesario.", icon: Store },
      { title: "Condiciones de mayoreo claras", description: "El mínimo de orden, el porcentaje de quita o descuento vienen adjuntos a la foto del producto. Nada escondido.", icon: CheckCircle2 },
      { title: "Empresas directas", description: "El dueño de los bienes. El que los importa o los ensambla es quien te los está proveyendo, evitando los tres escalones del 'trading' costoso.", icon: LayoutDashboard }
    ]}
    cierreH2="Tu departamento de compras ahora es digital."
    cierreText="Nunca más vas a ir a ciegas. Únete ya y verifica lo fácil que se hace la vida empresarial."
  />
), "Marketplace B2B Venezuela | Compra Mayor | Catálogo | Bitobbu", "El catálogo B2B más completo de Venezuela. Productos al mayor con condiciones claras, mínimos definidos y proveedores verificados. Todo en Bitobbu.");

import ComoFuncionaPageComponent from '../components/ComoFuncionaPage';

export const ComoFuncionaPage = withMeta(
  ComoFuncionaPageComponent,
  "¿Cómo Funciona Bitobbu? | Plataforma B2B Venezuela",
  "Descubre cómo Bitobbu conecta compradores y proveedores en Venezuela. Simple, rápido y confiable. Así funciona el marketplace B2B que tu negocio necesita."
);

