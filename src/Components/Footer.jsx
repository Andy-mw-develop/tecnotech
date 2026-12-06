export default function Footer() {
  return (
    <footer style={{ background: "#0a0a0a", borderTop: "1px solid #222", padding: "3rem 2rem", textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", alignItems: "center", marginBottom: "1rem" }}>
        <span style={{ fontSize: "1.2rem" }}>⚡</span>
        <span style={{ color: "#fff", fontWeight: 700 }}>TechStore</span>
      </div>
      <p style={{ color: "#444", fontSize: "0.85rem" }}>© 2025 TechStore · Todos los derechos reservados</p>
    </footer>
  );
}