// src/content/articles-loader.js

// Importa todos los artículos automáticamente usando Vite
// 'eager: true' carga todo al inicio (ideal para portfolios con pocos artículos)
const articleModules = import.meta.glob('./articles/*.js', { eager: true })

// Generamos el índice (lista de artículos) extrayendo solo la metadata
export const articlesIndex = Object.values(articleModules)
  .map((module) => {
    // Desestructuramos para separar el contenido HTML de los datos
    const { contenido, ...metadata } = module.default
    return metadata
  })
  .sort((a, b) => b.id - a.id) // Ordenamos: más reciente primero

// Función para obtener un artículo específico
// Se mantiene async para compatibilidad, pero los datos ya están en memoria
export async function loadArticle(id) {
  const path = `./articles/${id}.js`
  const module = articleModules[path]
  
  if (!module) {
    throw new Error(`Artículo con id ${id} no encontrado`)
  }
  
  return module.default
}
