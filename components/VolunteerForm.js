'use client';
import { FUNDACION, waLink } from '@/lib/data';

export default function VolunteerForm() {
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const msg = `Hola, quiero ser voluntario de la Fundación Paz y Amor.\nNombre: ${f.get('nombre')}\nTeléfono: ${f.get('telefono')}\nCómo quiero ayudar: ${f.get('modo')}\nMensaje: ${f.get('mensaje') || '—'}`;
    const { whatsapp, email } = FUNDACION.contacto;
    if (whatsapp) {
      window.open(waLink(msg), '_blank');
    } else if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent('Quiero ser voluntario')}&body=${encodeURIComponent(msg)}`;
    } else {
      alert(`Gracias, ${f.get('nombre')}. Configura un WhatsApp o correo en lib/data.js para recibir este mensaje.`);
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="f2">
        <label>Nombre completo<input type="text" name="nombre" required /></label>
        <label>Teléfono<input type="tel" name="telefono" required /></label>
      </div>
      <label>
        ¿Cómo quieres ayudar?
        <select name="modo" defaultValue="Ser voluntario en el hogar">
          <option>Ser voluntario en el hogar</option>
          <option>Apoyar en actividades de recaudación</option>
          <option>Donar en especie (alimentos, insumos)</option>
          <option>Acompañar un viaje</option>
          <option>Otro</option>
        </select>
      </label>
      <label>
        Cuéntanos un poco más
        <textarea name="mensaje" rows={3} placeholder="Disponibilidad, experiencia, lo que quieras contarnos…" />
      </label>
      <button className="btn" type="submit">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><use href="#ic-wa" /></svg>Enviar por WhatsApp
      </button>
    </form>
  );
}
