import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, loading, error }) => {
  if (loading) {
    return (
      <div className="grid-status">
        <div className="grid-status__spinner"></div>
        <p className="grid-status__text">Cargando catálogo de vanguardia...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid-status grid-status--error">
        <p className="grid-status__text">Hubo un problema al cargar el catálogo: {error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="grid-status">
        <p className="grid-status__text">No hay productos disponibles en esta sección.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;