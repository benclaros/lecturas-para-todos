export function formatearFecha(fecha) {
  if (!fecha) return 'Sin fecha';
  const [anio, mes, dia] = fecha.split('-');
  if (!anio || !mes || !dia) return fecha;
  return `${dia}/${mes}/${anio}`;
}

export function etiquetaEstado(estado) {
  return estado === 'prestado' ? 'En préstamo' : 'Devuelto';
}

export function textoCopias(disponibles, prestadas) {
  const textoDisponibles = disponibles === 1 ? '1 disponible' : `${disponibles} disponibles`;
  const textoPrestadas = prestadas === 1 ? '1 prestada' : `${prestadas} prestadas`;
  return `${textoDisponibles} · ${textoPrestadas}`;
}
