import React from "react";
import "./Products.css";

function Products({ products, addToCart }) {
  // Verificación por si los datos aún no llegan de la API
  if (!products || !Array.isArray(products) || products.length === 0) {
    return (
      <div className="products-container">
        <p>Cargando catálogo de productos...</p>
      </div>
    );
  }

  return (
    <div className="products-container">
      <h2 className="products-title">Productos Disponibles</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            
            <div className="image-wrapper">
              <img
                /* IMPORTANTE: 
                   Si tu carpeta en 'public' se llama 'imagenes_kova', 
                   la ruta debe empezar con /
                */
                src={`/imagenes_kova/${p.imagen}`}
                alt={p.nombre}
                className="product-image"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://via.placeholder.com/150?text=Sin+Imagen";
                }}
              />
            </div>

            <div className="product-info">
              <h3>{p.nombre}</h3>
              <p className="price">${Number(p.precio).toFixed(2)}</p>

              <div className="status-tags">
                {p.stock === 0 ? (
                  <span className="badge agotado">Agotado</span>
                ) : (
                  p.nuevo === 1 || p.nuevo === true ? (
                    <span className="badge nuevo">Nuevo</span>
                  ) : null
                )}
              </div>

              <p className="stock-text">
                {p.stock > 0 ? `Disponibles: ${p.stock}` : "Sin stock"}
              </p>

              <button
                className="btn-add"
                disabled={p.stock === 0}
                onClick={() => addToCart(p)}
              >
                {p.stock === 0 ? "No disponible" : "Agregar al carrito"}
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;