/** @type {import('next').NextConfig} */
const nextConfig = {
  // Genera HTML/CSS/JS estáticos en la carpeta `out/` (requerido para GitHub Pages)
  output: 'export',
  // GitHub Pages sirve el sitio en https://nicole276.github.io/Fundacion-Paz-y-Amor/
  basePath: '/Fundacion-Paz-y-Amor',
  // Genera `index.html` por ruta para que GitHub Pages lo sirva correctamente
  trailingSlash: true,
  // Oculta el indicador de desarrollo en la esquina
  devIndicators: false,
};

export default nextConfig;
