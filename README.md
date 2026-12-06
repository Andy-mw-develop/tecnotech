# Tecnotech

Tienda en línea de tecnología hecha con **React 19** y **Vite**: catálogo por categorías (computadores, audífonos, celulares…),
tarjetas de producto y carrito de compras.

Proyecto de programación web (universidad).

## Tecnologías

- React 19 con componentes funcionales y hooks
- React Router para la navegación entre páginas (SPA)
- Context API (`CartContext`) para el estado del carrito
- Consumo de API con `fetch` ([Fake Store API](https://fakestoreapi.com))
- Vite y ESLint

## Estructura

```
src/
├── Components/   Navbar, Hero, ProductGrid, ProductCard, Cart, Categorypage, Footer
├── pages/        Home, Computers, Headphones, Phones
├── context/      CartContext (estado del carrito)
├── data/         Productos de ejemplo
├── services/     api.js (Fake Store API)
└── styles/       CSS de cada componente
```

## Ejecutarlo

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npm run dev
```

Abre la dirección que muestra la consola (normalmente `http://localhost:5173`).

## Autor

Carlos Andrés Montoya Quintero · [GitHub](https://github.com/Andy-mw-develop)
