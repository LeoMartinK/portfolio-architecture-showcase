# ⚛️ Showcase de Arquitectura de Portfolio

[![React](https://img.shields.io/badge/React-18.x-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![Arquitectura](https://img.shields.io/badge/Arquitectura-Basada--en--Features-orange)](./src)
[![Licencia](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

> **⚠️ Architectural Showcase:** Este repositorio es una demostración arquitectónica "sanitizada" de mi portfolio profesional privado. Muestra **calidad de código, estructura de proyecto y estrategias de rendimiento**, manteniendo seguros los datos personales y la lógica propietaria.

---

## 🎯 Filosofía de Ingeniería

Este proyecto no es solo una muestra de UI; es una demostración de ingeniería frontend escalable. Mi enfoque prioriza la **mantenibilidad**, **escalabilidad** y el **rendimiento** sobre las soluciones rápidas.

### Decisiones Arquitectónicas Clave

#### 1. Estructura de Directorios Basada en Features (Funcionalidades)
En lugar de la separación tradicional por tipo de archivo (controladores, vistas), organizo el código por **Funcionalidades del Dominio**. Esto asegura una alta cohesión y hace que la base de código sea más fácil de navegar a medida que escala.

```text
src/
├── components/
│   ├── common/           # Elementos UI atómicos (Botones, Cards, Inputs)
│   ├── layout/           # Estructuras globales (Navbar, Footer)
│   └── features/         # Módulos específicos del dominio
│       ├── contact/      # ContactForm.jsx, useContactLogic.js, schemas.js
│       └── projects/     # ProjectGrid.jsx, ProjectCard.jsx, project-filters.js
├── hooks/                # Utilidades globales (useScroll, useWindowSize)
├── context/              # Estado global (Tema, Preferencias de Usuario)
└── utils/                # Funciones puras (formateadores, validadores)
```

#### 2. Separación de Responsabilidades (Lógica vs. UI)
Utilizo Hooks Personalizados para abstraer la lógica de negocio fuera de los componentes de UI. Esto hace que los componentes sean puramente presentacionales y más fáciles de testear.

- **Componente UI (.jsx)**: Responsable solo del renderizado.
- **Hook Personalizado (.js)**: Responsable de la gestión del estado, llamadas a API y efectos secundarios.

---

## 🧩 Comparativa de Arquitectura: React vs. Astro

Creo en usar la herramienta adecuada para el trabajo. Mira cómo difiere esta arquitectura en React de mi Motor de CV (Astro):

| Característica | Este Repo (Portfolio) ⚛️ | Mi Motor de CV (Astro) 🚀 |
|----------------|--------------------------|---------------------------|
| **Arquitectura** | SPA (Single Page App) | MPA (Multi-Page App) |
| **Objetivo Principal** | Alta Interactividad y Estado | SEO, Contenido y Velocidad |
| **Gestión de Estado** | React Context + Hooks | Nano Stores (Mínimo) |
| **Hidratación** | Total (Client-Side) | Parcial (Arquitectura de Islas) |
| **Fuente de Datos** | API / Headless CMS | Colecciones de Contenido Estático |

---

## ⚡ Estrategia de Rendimiento

Lograr una puntuación alta en Lighthouse requiere decisiones arquitectónicas deliberadas:

| Estrategia | Implementación | Beneficio |
|------------|----------------|-----------|
| **Code Splitting por Rutas** | React.lazy() + Suspense | Reduce el tamaño del bundle inicial cargando páginas solo al visitarlas. |
| **Optimización de Assets** | Imágenes WebP + width/height explícitos | Previene Layout Shifts (CLS) y reduce el ancho de banda. |
| **Re-renders Eficientes** | useCallback & React.memo | Previene renderizados innecesarios en listas/grids complejos. |

---

## 🛠️ Showcase de Código (Sanitizado)

### Snippet: useScrollToSection.js
Una solución robusta para manejar deep-linking y scroll suave dentro de un contexto SPA, manejando casos borde como el renderizado dinámico del DOM.

```javascript
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function useScrollToSection() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Lógica para manejar scroll en carga inicial o navegación
    const targetId = location.state?.scrollTo || location.hash.replace('#', '');

    if (targetId) {
      // Un pequeño timeout permite que el DOM se pinte antes de hacer scroll
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const scrollTo = (id) => {
    // Empujar el estado mantiene la URL limpia (sin #hash)
    navigate('/', { state: { scrollTo: id } });
  };

  return { scrollTo };
}
```

---

## 🚀 Configuración e Instalación

Este showcase es totalmente funcional. Puedes clonarlo y ejecutarlo localmente.

### Clonar el repo
```bash
git clone https://github.com/tu-usuario/portfolio-architecture-showcase.git
cd portfolio-architecture-showcase
```

### Instalar Dependencias
```bash
npm install
```

### Correr Servidor de Desarrollo
```bash
npm run dev
```

### Build para Producción
```bash
npm run build
```

---

## 🛡️ Nota de Sanitización

Dado que este es un showcase público de un repositorio privado:

- **PII (Información de Identificación Personal)** como emails, teléfonos y direcciones han sido reemplazados con marcadores (ej: `[EMAIL_REDACTED]`).
- **API Keys** han sido eliminadas de los archivos `.env`.
- **Assets Propietarios** (PDFs de clientes, logos específicos) están excluidos.
- **Historial de Commits** ha sido compactado (squashed) para proteger metadatos de desarrollo.

---

## 📬 Contacto

Si quieres discutir sobre la arquitectura o la implementación completa:

- **LinkedIn:** [Tu Perfil de LinkedIn](https://www.linkedin.com/in/leonardogaleano)
- **Email:** [leogaleano.pro@gmail.com](mailto:leogaleano.pro@gmail.com)

---

*Generado para propósitos educativos y de demostración.*
