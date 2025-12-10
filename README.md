# Leo Galeano — Portfolio

> Proyecto de portfolio personal moderno construido con **React 18 + Vite + Tailwind CSS** y desplegado en **Vercel**.

## 🎯 Descripción

Un portfolio responsivo y performante que showcasea proyectos, experiencia y habilidades. Diseñado con una estética moderna basada en una paleta de violetas, azules y glassmorphism, con navegación fluida y sin recargas (SPA).

**Live:** [leogaleano.vercel.app](https://leogaleano.vercel.app)

## 🚀 Tecnologías

- **React 18** - Interfaz de usuario interactiva
- **React Router DOM v6** - Navegación SPA con rutas limpias (sin hash)
- **Vite** - Build tool rápido y optimizado
- **Tailwind CSS** - Utility-first CSS
- **Vercel Analytics & Speed Insights** - Monitoreo de performance
- **PostCSS + Autoprefixer** - Procesamiento de CSS

## 📦 Instalación & Setup

```bash
# Instalar dependencias
npm install

# Entorno de desarrollo (hot reload)
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## 📁 Estructura del Proyecto

```
leogaleano/
├── public/
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── android-chrome-*.png
│   ├── logo.svg
│   ├── og-image.png
│   └── ... (assets PWA)
├── src/
│   ├── components/          # Componentes reutilizables
│   │   └── sections/        # Secciones principales
│   ├── pages/               # Páginas/vistas principales
│   │   ├── HomePage.jsx
│   │   ├── BlogPage.jsx
│   │   └── ArticlePage.jsx
│   ├── content/             # Datos estáticos
│   │   └── articles.js      # Sistema de blog
│   ├── css/                 # Estilos globales
│   ├── utils/               # Utilidades (GDPR, etc)
│   ├── App.jsx              # Router principal
│   └── main.jsx             # Punto de entrada
├── index.html               # Template HTML
├── vite.config.js           # Config Vite
├── tailwind.config.js       # Config Tailwind
├── postcss.config.js        # Config PostCSS
├── vercel.json              # Config Vercel (SPA routing)
└── package.json
```

## 🎨 Diseño & Estilos

### Color Brand
- **Primario:** `#dddaf5` (violeta suave)
- **Paleta extendida:** Violetas y azules profundos
- **Efectos:** Glassmorphism, degradados, bordes con glow

### Características de Diseño
- Interfaz responsiva: mobile-first
- Navegación con **drawer** en móvil, menú horizontal en desktop
- Cards con hover state con gradientes
- Animaciones suaves y transiciones
- Modo oscuro optimizado

## 🛣️ Rutas Disponibles

- `/` - Página principal (Hero, Servicios, Proyectos, Experiencia, Skills)
- `/about` - Información personal
- `/projects` - Portafolio de proyectos
- `/experience` - Experiencia profesional
- `/blog` - Listado de artículos
- `/blog/:slug` - Artículo individual
- `/contact` - Formulario de contacto

> Las URLs son limpias sin hash fragments (`/about` en lugar de `/#/about`). Vercel está configurado en `vercel.json` para manejar SPA routing correctamente.

## 📝 Sistema de Blog

El portfolio incluye un **sistema de blog completamente modular** basado en archivos JS.

### Agregar un Nuevo Artículo

1. Abre `src/content/articles.js`
2. Copia el template al final del archivo
3. Incrementa el `id` (el más alto = más reciente)
4. Completa los campos:
   - `titulo` - Título del artículo
   - `slug` - URL amigable (ej: `react-tips`)
   - `resumen` - Breve descripción (aparece en cards)
   - `contenido` - HTML completo del artículo
   - `fecha` - Formato YYYY-MM-DD
   - `categoria` - Etiqueta (ej: "React", "Performance")
   - `tiempoLectura` - Minutos estimados
5. Agrega el objeto AL FINAL del array `articles`
6. Commit & push → Vercel deploya automáticamente

### Ejemplo de Artículo

```javascript
{
  id: 5,
  titulo: "Mi Nuevo Artículo",
  slug: "mi-nuevo-articulo",
  resumen: "Breve descripción que aparece en la tarjeta...",
  contenido: `
    <h2>Subtítulo</h2>
    <p>Contenido en HTML...</p>
  `,
  fecha: "2025-11-18",
  categoria: "React",
  tiempoLectura: 5
}
```

## 🎯 Características Principales

✅ **SPA fluida sin recargas** - Navegación instantánea  
✅ **Rutas limpias** - URLs amigables sin hash  
✅ **Responsive design** - Mobile, tablet, desktop  
✅ **Performance optimizada** - Build con Vite optimizado  
✅ **SEO-friendly** - Slugs dinámicos, metadata  
✅ **Formulario de contacto** - Integración HubSpot  
✅ **Analytics** - Vercel Analytics + Google Analytics 4  
✅ **PWA-ready** - Icons y manifest para instalación  
✅ **Cumplimiento GDPR** - Consent Mode v2, cookie banner  
✅ **Código documentado** - Comentarios en español

## 🔧 Configuración Importante

### Vercel Routing (`vercel.json`)
Configurado para SPA routing: reescribe todas las rutas a `index.html` para que React Router las maneje.

### GA4 + Consent Mode v2
Implementado en `src/utils/gdpr.js` - respeta preferencias de cookies del usuario.

### Vite Config
Optimizado con bundle visualizer (rollup-plugin-visualizer) para análisis de tamaño.

## 📊 Deploy en Vercel

1. Conecta el repo a Vercel
2. Selecciona `npm run build` como comando
3. Vercel lee `vercel.json` automáticamente
4. Deploy instantáneo en cada push a `main`

## 🛠️ Documentación Adicional

- [ABOUT.md](./ABOUT.md) - Descripción general del proyecto
- [FORM_OPTIMIZATION_GUIDE.md](./FORM_OPTIMIZATION_GUIDE.md) - Guía de optimización de formularios
- [IOS26_IMPLEMENTATION.md](./IOS26_IMPLEMENTATION.md) - Implementación de Safari iOS 26

## 📝 Notas de Desarrollo

- **Commits convencionales** - Usa `feat:`, `fix:`, `docs:`, `chore:`
- **Ramas por feature** - `feature/nombre-feature`
- **PR con screenshots** - Incluye cambios visuales en PRs
- **CSS modular** - Estilos en componentes o `src/css/`

## 🤝 Contribuir

Este es un proyecto personal, pero si encuentras bugs o tienes sugerencias:

1. Abre un issue describiendo el problema
2. Crea un branch: `git checkout -b feature/mejora`
3. Commit y push: `git push origin feature/mejora`
4. Abre un PR con descripción y screenshots

## 📞 Contacto 

**Leo Galeano**  
🔗 [Portfolio](https://leogaleano.vercel.app)  
💼 [LinkedIn](#)  
📧 [Email](#)

---

**Hecho con pasión por Leo Galeano © 2025**
