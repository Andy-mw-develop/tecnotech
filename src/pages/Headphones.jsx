import CategoryPage from "../components/CategoryPage";
import { products } from "../data/products";

export default function Headphones() {
  const headphones = products.filter(p => p.category === "Audio");
  return (
    <CategoryPage
      title="Audífonos"
      emoji="🎧"
      description="Sonido inmersivo con cancelación de ruido activa, audio de alta fidelidad y diseño ergonómico para largas jornadas."
      products={headphones}
    />
  );
}