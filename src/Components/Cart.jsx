import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

export default function Cart() {
  const { cart, removeFromCart, total, isOpen, setIsOpen } = useCart();
  if (!isOpen) return null;

  return (
    <div className="cart__overlay">
      <div onClick={() => setIsOpen(false)} className="cart__backdrop" />
      <div className="cart__panel">
        <div className="cart__header">
          <h2 className="cart__title">Tu carrito</h2>
          <button onClick={() => setIsOpen(false)} className="cart__close-btn">✕</button>
        </div>
        {cart.length === 0 ? (
          <p className="cart__empty">Tu carrito está vacío</p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="cart__item">
                <span className="cart__item-image">{item.image}</span>
                <div className="cart__item-info">
                  <p className="cart__item-name">{item.name}</p>
                  <p className="cart__item-meta">x{item.qty} · ${(item.price * item.qty).toLocaleString()}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="cart__item-remove">🗑</button>
              </div>
            ))}
            <div className="cart__footer">
              <div className="cart__total-row">
                <span className="cart__total-label">Total</span>
                <span className="cart__total-value">${total.toLocaleString()}</span>
              </div>
              <button className="cart__checkout-btn">Finalizar compra →</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}