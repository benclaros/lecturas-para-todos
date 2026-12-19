async function pedirJson(ruta) {
  const respuesta = await fetch(ruta);
  if (!respuesta.ok) {
    throw new Error(`No se pudo consultar ${ruta}`);
  }
  return respuesta.json();
}

export function obtenerResumenRest() {
  return pedirJson('/api/resumen');
}

export function obtenerUsuariosRest() {
  return pedirJson('/api/usuarios');
}

export function obtenerUsuarioRest(id) {
  return pedirJson(`/api/usuarios/${id}`);
}

export function obtenerSaludRest() {
  return pedirJson('/api/health');
}
