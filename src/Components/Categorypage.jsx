import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import { fetchElectronics } from '../services/api';

const Categorypage = () => {
  // useParams captura el segmento dinámico de la URL configurado en el Router
  const { categoryId } = useParams();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCategoryProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchElectronics();
        
        // Filtramos localmente los datos de la FakeStore API según el parámetro de la URL
        const filtered = data.filter((product) => {
          const title = product.title.toLowerCase();
          const currentCategory = categoryId.toLowerCase();
          
          if (currentCategory === 'laptops') {
            return title.includes('laptop') || title.includes('acer') || title.includes('asus');
          }
          if (currentCategory === 'telefonos' || currentCategory === 'phones') {
            return title.includes('phone') || title.includes('mobile');
          }
          if (currentCategory === 'audifonos' || currentCategory === 'audio') {
            return title.includes('audio') || title.includes('mic') || title.includes('speaker');
          }
          if (currentCategory === 'monitores') {
            return title.includes('monitor') || title.includes('screen');
          }
          
          return false;
        });

        setProducts(filtered);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadCategoryProducts();
  }, [categoryId]); // El useEffect se dispara cada vez que cambias de categoría en la URL

  // Formateamos el texto del parámetro para usarlo como título visual (ej: "laptops" -> "Laptops")
  const pageTitle = categoryId 
    ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) 
    : 'Categoría';

  return (
    <main className="category-page">
      <section className="catalog-section">
        <h1 className="catalog-section__title" style={{ margin: '32px 0', textAlign: 'center' }}>
          {pageTitle}
        </h1>
        
        <ProductGrid 
          products={products} 
          loading={loading} 
          error={error} 
        />
      </section>
    </main>
  );
};

export default Categorypage;