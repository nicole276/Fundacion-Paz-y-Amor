export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="foot">
      <div className="wrap footWrap">
        <p>© {year} Fundación Paz y Amor. Hecho con cariño para nuestros abuelos.</p>
        <p className="legal">
          Tratamos tus datos conforme a la Ley 1581 de 2012 de Protección de Datos Personales. Esta página
          informativa cumple la Ley 527 de 1999 sobre comercio electrónico y mensajes de datos.
        </p>
      </div>
    </footer>
  );
}
