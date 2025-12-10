/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // TUS COLORES BASE EXACTOS
        'bg-base': '#040414',
        'bg-secondary': '#04043c',
        'card-1': '#040434',
        'card-2': '#04042c',
        'muted': '#d9d5fc',
        'black-base': '#000000',

        // TUS VIOLETAS
        'violet-500': '#5706f3', // Corregido a 6 dígitos estándar basado en tu gradiente
        'violet-600': '#4707a0',
        'violet-400': '#8404dc',
        'violet-300': '#3704c9',
        'violet-700': '#14043c',
        'violet-800': '#0e048c',
        
        // TUS AZULES
        'blue-400': '#24c1fb',
        'blue-500': '#105af8',
        'blue-600': '#044ca0',
        'blue-700': '#04246b',
        
        // UTILIDAD
        'glass-base': 'rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        // TUS GRADIENTES EXACTOS
        'grad-primary': 'linear-gradient(135deg, #5706f3, #24c1fb)',
        'grad-royal': 'linear-gradient(135deg, #4707a0, #8404dc)',
        'grad-deep': 'linear-gradient(135deg, #044ca0, #04246b)',
      },
    },
  },
  plugins: [],
}
