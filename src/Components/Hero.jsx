import "../styles/Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <p className="hero__tag">Tecnología de vanguardia</p>
      <h1 className="hero__title">
        El futuro está<br />
        <span className="hero__title-gradient">en tus manos</span>
      </h1>
      <p className="hero__desc">
        Los mejores productos tecnológicos con envío gratis y garantía extendida.
      </p>
      <button className="hero__btn">Ver productos →</button>
    </section>
  );
}