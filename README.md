# Bitobbu - Plataforma B2B y Landing Page

¡Bienvenido al repositorio de la landing page de **Bitobbu**! Esta plataforma está diseñada para conectar de manera inteligente a compradores (empresas y comercios) con fábricas, distribuidores y proveedores mayoristas certificados en Venezuela.

---

## 🚀 Acerca del Proyecto

Bitobbu simplifica el comercio al por mayor permitiendo a los compradores publicar requerimientos y recibir ofertas estructuradas de múltiples proveedores calificados.

### Características Principales:
*   **Match Inteligente**: Los compradores publican sus necesidades y los proveedores correctos son notificados automáticamente.
*   **Vitrina de Proveedores**: Espacio dedicado para que los mayoristas expongan su catálogo, cantidades mínimas, precios y condiciones de venta.
*   **Módulo de Análisis e Inteligencia**: Tableros interactivos para monitoreo de métricas, optimización de caja y análisis de riesgo vs. mercado.
*   **Negociación en Tiempo Real**: Chat interactivo integrado para concretar condiciones y acordar cierres de venta.
*   **Optimización SEO**: Páginas dinámicas autogeneradas para potenciar el posicionamiento orgánico de categorías mayoristas.

---

## 🛠️ Tecnologías Utilizadas

*   **Frontend**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
*   **Empaquetador & Herramientas de Build**: [Vite 6](https://vite.dev/)
*   **Diseño y Estilizado**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Animaciones**: [Motion](https://motion.dev/) (`motion/react`)
*   **Gráficos**: [Recharts](https://recharts.org/)
*   **Iconos**: [Lucide React](https://lucide.dev/)
*   **Inteligencia Artificial**: SDK Oficial de Google Gen AI (`@google/genai`)

---

## ⚙️ Desarrollo Local

Sigue estos pasos para instalar y ejecutar el proyecto en tu entorno local:

### 1. Prerrequisitos
Asegúrate de tener instalado **Node.js** (versión 18 o superior recomendada).

### 2. Instalar Dependencias
Instala los paquetes necesarios definidos en el proyecto:
```bash
npm install
```

### 3. Configuración de Variables de Entorno (Opcional)
Si usas funciones de Inteligencia Artificial de Gemini, copia el archivo de ejemplo `.env.example` como `.env.local` y configura tu API Key:
```bash
# Copiar el archivo de ejemplo
cp .env.example .env.local
```
Luego edita `.env.local` con tu valor de API:
```env
GEMINI_API_KEY=tu_api_key_aqui
```

### 4. Ejecutar Servidor de Desarrollo
Para levantar el servidor localmente en el puerto `3000`:
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:3000`.

---

## 📦 Compilación para Producción (Despliegue)

Para generar la versión optimizada de producción:

```bash
npm run build
```

Este comando creará una carpeta llamada `dist/` en la raíz del proyecto que contiene todo el bundle optimizado (HTML, CSS y JS minificados).

### Despliegue en Vercel 🚀
Al conectar este repositorio a **Vercel**, el sistema detectará el preset automáticamente. La configuración por defecto es:
*   **Framework Preset**: `Vite`
*   **Build Command**: `npm run build` o `vite build`
*   **Output Directory**: `dist`
*   **Install Command**: `npm install`
