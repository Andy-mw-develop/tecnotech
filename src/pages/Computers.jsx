import CategoryPage from "../components/CategoryPage";
import { products } from "../data/products";

export default function Computers() {
  const computers = products.filter(p => p.category === "Laptops");
  return (
    <CategoryPage
      title="Computadores"
      emoji="💻"
      description="Laptops de alto rendimiento para trabajo, diseño y gaming. Procesadores de última generación y pantallas de alta fidelidad."
      products={computers}
    />
  );
}