const BASE_URL = 'https://fakestoreapi.com';

// Función para obtener todos los productos (por si la necesitas)
export const fetchAllProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) throw new Error('Error al cargar los productos');
  return response.json();
};

// Función para obtener solo tecnología (Ideal para TechStore)
export const fetchElectronics = async () => {
  const response = await fetch(`${BASE_URL}/products/category/electronics`);
  if (!response.ok) throw new Error('Error al cargar la categoría');
  return response.json();
};