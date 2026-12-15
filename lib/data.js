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
    { icon: 'ic-leaf', nombre: 'Finca campestre', lugar: 'Villa de Leyva', precio: 'desde $120.000 / noche', texto: 'Casa completa con zonas verdes, pensada para desconectarse en familia.' },
    { icon: 'ic-sun', nombre: 'Casita junto al río', lugar: 'Melgar, Tolima', precio: 'desde $110.000 / noche', texto: 'Clima cálido, piscina natural cerca y precio accesible todo el año.' },
  ],

  /* ---------- Galería (ilustraciones de muestra; reemplaza por fotos reales) ---------- */
  galeria: [
    { icon: 'ic-heart', texto: 'Tardes de compañía en el hogar' },
    { icon: 'ic-market', texto: 'Bazar solidario de octubre' },
    { icon: 'ic-house', texto: 'Familias en nuestras casitas de viaje' },
    { icon: 'ic-cards', texto: 'Bingo familiar con la comunidad' },
    { icon: 'ic-nurse', texto: 'Cuidadores visitando hogares' },
    { icon: 'ic-sun', texto: 'Celebrando cumpleaños en el hogar' },
  ],
};

export function waLink(msg) {
  return FUNDACION.contacto.whatsapp
    ? `https://wa.me/${FUNDACION.contacto.whatsapp}?text=${encodeURIComponent(msg)}`
    : '#';
}
