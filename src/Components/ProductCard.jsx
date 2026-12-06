import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        <img 
          src={product.image} 
          alt={product.title} 
          className="product-card__image" 
        />
      </div>
      <div className="product-card__content">
        <span className="product-card__category">Tecnología</span>
        <h3 className="product-card__title" title={product.title}>
          {product.title}
        </h3>
        <div className="product-card__footer">
          <p className="product-card__price">${product.price.toFixed(2)}</p>
          <button className="product-card__add-button" aria-label={`Agregar ${product.title} al carrito`}>
            <span>+ Agregar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;