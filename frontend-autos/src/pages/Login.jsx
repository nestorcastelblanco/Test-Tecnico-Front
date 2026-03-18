import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", response.data.token);
      setMensaje("Inicio de sesión exitoso");
      navigate("/cars");
    } catch (error) {
      setMensaje(error.response?.data?.message || "Error al iniciar sesión");
    }
  };

  return (
    <div className="container">
      <div className="login-wrapper">
        <div className="card">
          <div className="login-header">
            <span className="badge">Sistema de Autos</span>
            <h1>Bienvenido</h1>
            <p>Inicia sesión para gestionar tus vehículos de forma segura.</p>
          </div>

          <form className="form" onSubmit={handleLogin}>
            <div className="input-group">
              <label>Correo electrónico</label>
              <input
                type="email"
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Contraseña</label>
              <input
                type="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary btn-block">
              Ingresar
            </button>
          </form>

          {mensaje && <div className="message">{mensaje}</div>}

          <p style={{ marginTop: "16px", textAlign: "center" }}>
            ¿No tienes cuenta? <Link to="/register">Crear cuenta</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;