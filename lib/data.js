/* Fundación Paz y Amor — datos editables (todo lo que ves en la página sale de aquí) */
export const FUNDACION = {
  /* ---------- Contacto ----------
     whatsapp: solo números con indicativo de país, sin +, espacios ni guiones. Ej: 573001234567
     Deja vacío ('') lo que no quieras mostrar. */
  contacto: {
    whatsapp: '573001234567',
    email: 'contacto@fundacionpazyamor.org',
    telefono: '+57 300 123 4567',
    direccion: 'Calle 10 # 5-20, Bogotá, Colombia',
    instagram: '',
    facebook: '',
    banco: 'Cuenta de ahorros Bancolombia 000-000000-00 · Fundación Paz y Amor NIT 900.000.000-0',
  },
  mensajesWA: {
    donar: 'Hola, quiero hacer una donación a la Fundación Paz y Amor. ¿Me pueden dar más información?',
    cuidadores: 'Hola, quisiera información sobre el servicio de cuidadores en casa.',
    viaje: (nombre) => `Hola, quiero más información sobre el viaje "${nombre}".`,
  },

  /* ---------- Actividades de recaudación ---------- */
  actividades: [
    { icon: 'ic-market', nombre: 'Bazar solidario', fecha: 'Cada tercer sábado del mes', texto: 'Venta de comida, artesanías y detalles hechos por nuestros abuelos y voluntarios.' },
    { icon: 'ic-cards', nombre: 'Bingo familiar', fecha: 'Un sábado al mes', texto: 'Tardes de bingo abiertas a toda la comunidad, con premios donados por aliados.' },
    { icon: 'ic-run', nombre: 'Caminata solidaria', fecha: 'Dos veces al año', texto: 'Una caminata abierta al público; la inscripción se destina por completo al hogar.' },
  ],

  /* ---------- Viajes / turismo solidario ---------- */
  viajes: [
    { icon: 'ic-house', nombre: 'Casita de montaña', lugar: 'Sasaima, Cundinamarca', precio: 'desde $95.000 / noche', texto: 'Hospedaje tipo casita, ideal para familias o grupos pequeños, en medio de la naturaleza.' },
    { icon: 'ic-leaf', nombre: 'Finca campestre', lugar: 'Villa de Leyva, Boyacá', precio: 'desde $120.000 / noche', texto: 'Casa completa con zonas verdes, pensada para desconectarse en familia.' },
    { icon: 'ic-sun', nombre: 'Casita junto al río', lugar: 'Melgar, Tolima', precio: 'desde $110.000 / noche', texto: 'Clima cálido, piscina natural cerca y precio accesible todo el año.' },
    { icon: 'ic-leaf', nombre: 'Cabaña del Cocora', lugar: 'Salento, Quindío', precio: 'desde $130.000 / noche', texto: 'Cabaña en el eje cafetero, a minutos del Valle del Cocora y de las palmas de cera.' },
    { icon: 'ic-sun', nombre: 'Apartamento frente al mar', lugar: 'Santa Marta, Magdalena', precio: 'desde $150.000 / noche', texto: 'Playa tranquila, clima cálido y opción de hospedaje para familias o parejas.' },
    { icon: 'ic-house', nombre: 'Hospedaje en el puerto', lugar: 'Cartagena, Bolívar', precio: 'desde $185.000 / noche', texto: 'Cerca del centro histórico, ideal para recorrer la ciudad amurallada a pie.' },
    { icon: 'ic-sun', nombre: 'Termas de Paipa', lugar: 'Paipa, Boyacá', precio: 'desde $125.000 / noche', texto: 'Aguas termales, clima fresco y paisaje de lago, perfecto para descansar.' },
    { icon: 'ic-house', nombre: 'Casa de pueblo colonial', lugar: 'Barichara, Santander', precio: 'desde $115.000 / noche', texto: 'Calles de piedra, artesanías y miradores sobre el cañón del Chicamocha.' },
    { icon: 'ic-leaf', nombre: 'Finca de café', lugar: 'Montenegro, Quindío', precio: 'desde $105.000 / noche', texto: 'Desayuno de campo, recorrido por el cafetal y hamacas en el jardín.' },
  ],

  /* ---------- Galería (ilustraciones de muestra; reemplaza por fotos reales) ---------- */
  galeria: [
    { icon: 'ic-heart', texto: 'Tardes de compañía en el hogar' },
    { icon: 'ic-market', texto: 'Bazar solidario de octubre' },
    { icon: 'ic-house', texto: 'Familias en nuestras casitas de viaje' },
    { icon: 'ic-cards', texto: 'Bingo familiar con la comunidad' },
    { icon: 'ic-nurse', texto: 'Cuidadores visitando hogares' },
    { icon: 'ic-sun', texto: 'Celebrando cumpleaños en el hogar' },
    { icon: 'ic-leaf', texto: 'Jardín y cuidado de plantas' },
    { icon: 'ic-run', texto: 'Caminata solidaria del domingo' },
    { icon: 'ic-wa', texto: 'Voluntarios preparando el almuerzo' },
  ],
};

export function waLink(msg) {
  return FUNDACION.contacto.whatsapp
    ? `https://wa.me/${FUNDACION.contacto.whatsapp}?text=${encodeURIComponent(msg)}`
    : '#';
}
