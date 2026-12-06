import CategoryPage from "../components/CategoryPage";
import { products } from "../data/products";

export default function Phones() {
  const phones = products.filter(p => p.category === "Smartphones");
  return (
    <CategoryPage
      title="Smartphones"
      emoji="📱"
      description="Los últimos smartphones con la mejor tecnología del mercado. Conectividad 5G, cámaras profesionales y autonomía de día completo."
      products={phones}
    />
  );
}