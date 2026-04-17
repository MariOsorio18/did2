import React from "react";
import "./cart.css";

function Cart({ cart, increase, decrease, remove, closeCart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0
  );

  return (
    <div className="cart-sidebar">
      {/* BOTÓN CERRAR */}
      <button className="close-btn" onClick={closeCart}>
        ❌
      </button>

      <h2> 🛒 Carrito</h2>

      {cart.length === 0 ? (
        <p className="empty">Vacío</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.imagen} alt={item.nombre} />

              <div>
                <h4>{item.nombre}</h4>
                <p>${item.precio}</p>

                <div className="controls">
                  <button onClick={() => decrease(item.id)}>-</button>
                  <span>{item.cantidad}</span>
                  <button onClick={() => increase(item.id)}>+</button>
                </div>
              </div>

              <button onClick={() => remove(item.id)}>🗑️</button>
            </div>
          ))}

          <h3>Total: ${total}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;