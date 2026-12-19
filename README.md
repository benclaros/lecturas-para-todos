# Lecturas para Todos

Sistema de consulta para la biblioteca **Lecturas para Todos**. Permite ver usuarios con sus préstamos y explorar el catálogo por género literario. No incluye login ni operaciones de alta, edición o baja.

## Qué resuelve

- Lista de usuarios con los libros que tienen o tuvieron en préstamo: nombre, título, autor, ISBN, fecha de préstamo y fecha de devolución.
- Catálogo filtrable por género, con un máximo de 10 libros por género.
- En cada libro: copias prestadas, copias disponibles, título, autor, ISBN y usuarios que tienen una copia en este momento.

## Arquitectura

```
frontend/   React + Vite + Tailwind CSS + React Router + React Redux
backend/    Mock REST + GraphQL (Express)
```

El frontend consume **ambos** protocolos:

| Vista | Protocolo | Endpoint |
| --- | --- | --- |
| Inicio (indicadores) | REST | `GET /api/resumen`, `GET /api/health` |
| Inicio (géneros) | GraphQL | `POST /graphql` |
| Usuarios y préstamos | REST | `GET /api/usuarios`, `GET /api/usuarios/:id` |
| Catálogo por género | GraphQL | `POST /graphql` |

El backend es mock: los datos viven en memoria (`backend/src/data.js`).

La navegación usa React Router. El estado global (inicio, usuarios, ficha y catálogo) se guarda en React Redux.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
npm run install:all
npm install
```

## Ejecución

En la raíz del proyecto:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- REST: http://localhost:4000/api/usuarios
- GraphQL: http://localhost:4000/graphql

También se pueden levantar por separado:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

## Pruebas

Pruebas unitarias (Jest + React Testing Library), con umbral de cobertura superior al 70%:

```bash
npm test --prefix backend
npm test --prefix frontend
```

Pruebas end to end (Cypress), con umbral de cobertura superior al 50%:

```bash
npm run test:e2e --prefix frontend
```

Si Cypress pide instalar su binario:

```bash
cd frontend
npx cypress install
```

## Ejemplos de consulta

REST:

```http
GET http://localhost:4000/api/usuarios
GET http://localhost:4000/api/libros?genero=Novela
```

GraphQL:

```graphql
query {
  libros(genero: "Novela", limite: 10) {
    titulo
    autor
    isbn
    copiasPrestadas
    copiasDisponibles
    usuariosPrestamo { nombre fechaPrestamo fechaDevolucion }
  }
}
```

## Alcance

- Acceso directo a la página principal, sin autenticación.
- Solo lectura.
- Diseño visual definido para esta entrega: paleta tinta, papel y oro.
