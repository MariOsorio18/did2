import React, { useState } from "react";
import "./Login.css";

function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isRegister
      ? "http://localhost:5000/api/register"
      : "http://localhost:5000/api/login";

    const body = isRegister
      ? { nombre, email, password }
      : { email, password };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (isRegister) {
        alert("Usuario creado ");
        setIsRegister(false);
      } else {
        if (data.token) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          alert("Credenciales incorrectas ");
        }
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión ");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2>{isRegister ? "Crear cuenta" : "Iniciar sesión"}</h2>

        <form onSubmit={handleSubmit} className="login-form">

          {isRegister && (
            <input
              className="login-input"
              placeholder="Nombre completo"
              onChange={(e) => setNombre(e.target.value)}
            />
          )}

          <input
            className="login-input"
            placeholder="Correo electrónico"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="login-input"
            type="password"
            placeholder="Contraseña"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-button" type="submit">
            {isRegister ? "Registrarse" : "Entrar"}
          </button>
        </form>

        <button
          className="login-switch"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "¿Ya tienes cuenta? Inicia sesión"
            : "¿No tienes cuenta? Crear cuenta"}
        </button>

      </div>
    </div>
  );
}

export default Login;