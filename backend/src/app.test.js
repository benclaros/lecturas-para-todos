import request from 'supertest';
import { crearApp } from './app.js';

const app = crearApp();

describe('API REST mock', () => {
  test('health y resumen responden con indicadores', async () => {
    const health = await request(app).get('/api/health');
    expect(health.status).toBe(200);
    expect(health.body.protocolos).toEqual(['REST', 'GraphQL']);

    const resumen = await request(app).get('/api/resumen');
    expect(resumen.body.usuarios).toBe(8);
  });

  test('lista géneros, usuarios y el detalle de un usuario', async () => {
    const generos = await request(app).get('/api/generos');
    expect(generos.body).toContain('Misterio');

    const usuarios = await request(app).get('/api/usuarios');
    expect(usuarios.body[0].prestamos).toBeDefined();

    const detalle = await request(app).get('/api/usuarios/u2');
    expect(detalle.body.nombre).toBe('Diego Fuentes');
    expect(detalle.body.prestamosActivos[0].libro.titulo).toBeDefined();

    const faltante = await request(app).get('/api/usuarios/nope');
    expect(faltante.status).toBe(404);
  });

  test('filtra préstamos y libros por género con tope de 10', async () => {
    const activos = await request(app).get('/api/prestamos?estado=prestado');
    expect(activos.body.every((item) => item.estado === 'prestado')).toBe(true);

    const todos = await request(app).get('/api/prestamos');
    expect(todos.body.length).toBeGreaterThan(activos.body.length);

    const novelas = await request(app).get('/api/libros?genero=Novela');
    expect(novelas.body).toHaveLength(10);
    expect(novelas.body[0].copiasDisponibles).toBeGreaterThanOrEqual(0);
    expect(novelas.body[0].usuariosPrestamo).toBeDefined();

    const catalogo = await request(app).get('/api/catalogo');
    expect(catalogo.body[0].libros.length).toBeLessThanOrEqual(10);
  });

  test('entrega detalle de libro o 404', async () => {
    const libro = await request(app).get('/api/libros/l1');
    expect(libro.body.isbn).toBe('978-0307474728');

    const faltante = await request(app).get('/api/libros/nope');
    expect(faltante.status).toBe(404);
  });
});

describe('API GraphQL mock', () => {
  test('describe el endpoint y rechaza consultas vacías', async () => {
    const info = await request(app).get('/graphql');
    expect(info.body.mensaje).toMatch(/POST/);

    const vacia = await request(app).post('/graphql').send({});
    expect(vacia.status).toBe(400);
  });

  test('consulta catálogo, usuario y libro', async () => {
    const catalogo = await request(app)
      .post('/graphql')
      .send({
        query: `{
          resumen { usuarios prestamosActivos }
          generos
          catalogo { genero totalLibros libros { titulo copiasPrestadas copiasDisponibles } }
        }`,
      });

    expect(catalogo.status).toBe(200);
    expect(catalogo.body.data.resumen.usuarios).toBe(8);
    expect(catalogo.body.data.catalogo[0].libros.length).toBeLessThanOrEqual(10);

    const usuario = await request(app)
      .post('/graphql')
      .send({
        query: 'query($id: ID!) { usuario(id: $id) { nombre prestamosActivos { fechaPrestamo libro { titulo isbn } } } }',
        variables: { id: 'u1' },
      });
    expect(usuario.body.data.usuario.nombre).toBe('Camila Rojas');

    const libro = await request(app)
      .post('/graphql')
      .send({
        query: '{ libro(id: "l13") { titulo autor isbn usuariosPrestamo { nombre } } libroInexistente: libro(id: "zzz") { titulo } }',
      });
    expect(libro.body.data.libro.titulo).toBe('Dune');
    expect(libro.body.data.libroInexistente).toBeNull();
  });

  test('devuelve error cuando la consulta es inválida', async () => {
    const invalida = await request(app).post('/graphql').send({ query: '{ noExiste }' });
    expect(invalida.status).toBe(400);
    expect(invalida.body.errors).toBeDefined();
  });
});
