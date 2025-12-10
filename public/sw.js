// public/sw.js
// ESTE SCRIPT ES UN "LIMPIADOR". Reemplaza al SW anterior para eliminar la caché corrupta.

self.addEventListener('install', (e) => {
  // Obliga a este SW a activarse inmediatamente, sin esperar
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  // 1. Desregistrarse a sí mismo para dejar de controlar la página
  self.registration.unregister()
    .then(() => {
      // 2. Tomar control de todos los clientes (pestañas) abiertas
      return self.clients.matchAll();
    })
    .then((clients) => {
      // 3. Forzar la recarga de la página en el navegador del usuario
      // Esto hará que el navegador pida los archivos .js nuevos al servidor
      clients.forEach((client) => client.navigate(client.url));
    });
});
