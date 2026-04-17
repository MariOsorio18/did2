import React, { useState } from "react";
import "./admin.css";

function Admin({ products, addProduct, deleteProduct }) {
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
    imagen: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct({
      ...form,
      precio: Number(form.precio),
      stock: Number(form.stock),
      nuevo: true,
    });
  };

  return (
    <div className="admin">
      <h2>🛠️ Panel Administrador</h2>

      {/* FORMULARIO */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nombre"
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        />
        <input
          placeholder="Precio"
          type="number"
          onChange={(e) => setForm({ ...form, precio: e.target.value })}
        />
        <input
          placeholder="Stock"
          type="number"
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />
        <input
          placeholder="Ruta imagen"
          onChange={(e) => setForm({ ...form, imagen: e.target.value })}
        />

        <button type="submit">Agregar</button>
      </form>

      {/* LISTA */}
      <div className="admin-list">
        {products.map((p) => (
          <div key={p.id} className="admin-item">
            <img src={p.imagen} alt={p.nombre} />
            <p>{p.nombre}</p>

            <button onClick={() => deleteProduct(p.id)}>
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;