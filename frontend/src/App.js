import React, { useState, useEffect } from "react";
import Products from "./Products";
import Cart from "./Cart";
import Login from "./Login";

function App() {
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [showCart, setShowCart] = useState(false);
  const [products, setProducts] = useState([]);

  // 🔥 CARGAR PRODUCTOS DESDE BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/productos")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error cargando productos:", err));
  }, []);

  // 🛒 AGREGAR AL CARRITO
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, cantidad: 1 }]);
    }
  };

  // 🔐 LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div>

      {/* 🔐 LOGIN */}
      {!token && <Login setToken={setToken} />}

      {/* 🔓 APP */}
      {token && (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px" }}>
            
            <button onClick={logout}>
              Cerrar sesión
            </button>

            <button onClick={() => setShowCart(true)}>
              🛒 ({cart.length})
            </button>

          </div>

          <Products products={products} addToCart={addToCart} />

          {showCart && (
            <Cart cart={cart} closeCart={() => setShowCart(false)} />
          )}
        </>
      )}
    </div>
  );
}

export default App;