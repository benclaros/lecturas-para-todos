import { crearApp } from './app.js';

const puerto = Number(process.env.PORT) || 4000;
const app = crearApp();

app.listen(puerto, () => {
  console.log(`Backend mock de Lecturas para Todos en http://localhost:${puerto}`);
  console.log(`REST:     http://localhost:${puerto}/api/usuarios`);
  console.log(`GraphQL:  http://localhost:${puerto}/graphql`);
});
