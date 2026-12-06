// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import { fetchElectronics } from '../services/api';

const Home = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Todos');

  // Categorías basadas exactamente en tu diseño visual
  const categories = [
    'Todos', 'Laptops', 'Smartphones', 'Audio', 
    'Tablets', 'TVs', 'Gaming', 'Wearables', 'Monitores'
  ];

  // 1. Llamada inicial a la API al montar el componente
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchElectronics();
        setAllProducts(data);
        setFilteredProducts(data); // Al inicio mostramos todos
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // 2. Filtro lógico local basado en los datos de FakeStore API
  useEffect(() => {
    if (activeCategory === 'Todos') {
      setFilteredProducts(allProducts);
    } else {
      const filtered = allProducts.filter((product) => {
        const title = product.title.toLowerCase();
        
        // Mapeo inteligente según los títulos que devuelve FakeStore
        if (activeCategory === 'Laptops') return title.includes('laptop') || title.includes('acer') || title.includes('asus');
        if (activeCategory === 'Smartphones') return title.includes('phone') || title.includes('mobile');
        if (activeCategory === 'Audio') return title.includes('audio') || title.includes('mic') || title.includes('speaker');
        if (activeCategory === 'Monitores') return title.includes('monitor') || title.includes('screen') || title.includes('display');
        if (activeCategory === 'TVs') return title.includes('tv') || title.includes('television');
        
        return false;
      });
      setFilteredProducts(filtered);
    }
  }, [activeCategory, allProducts]);

  return (
    <main className="home-page">
      <Hero />
      
      <section className="catalog-section">
        <h2 className="catalog-section__title">Nuestros Productos</h2>
        
        {/* Barra de filtros dinámica */}
        <div className="filter-container">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-button ${activeCategory === cat ? 'filter-button--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Renderizado de la cuadrícula con estados dinámicos */}
        <ProductGrid 
          products={filteredProducts} 
          loading={loading} 
          error={error} 
        />
      </section>
    </main>
  );
};

export default Home;