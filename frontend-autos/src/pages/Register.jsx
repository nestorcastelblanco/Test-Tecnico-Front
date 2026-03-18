import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/auth/register", form);

      setMensaje("Usuario registrado correctamente");

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {

      console.error(error.response?.data || error.message);

      setMensaje(
        error.response?.data?.message || "Error al registrar usuario"
      );

    }

  };

  return (

    <div className="container">

      <div className="login-wrapper">

        <div className="card">

          <div className="login-header">
            <span className="badge">Registro</span>
            <h1>Crear cuenta</h1>
            <p>Completa tus datos para registrarte.</p>
          </div>

          <form className="form" onSubmit={handleSubmit}>

            <div className="input-group">
              <label>Usuario</label>
              <input
                type="text"
                name="username"
                placeholder="Tu usuario"
                value={form.username}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Correo</label>
              <input
                type="email"
                name="email"
                placeholder="ejemplo@correo.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Contraseña</label>
              <input
                type="password"
                name="password"
                placeholder="Tu contraseña"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-primary btn-block">
              Registrarse
            </button>

          </form>

          {mensaje && <div className="message">{mensaje}</div>}

          <p style={{ marginTop: "16px", textAlign: "center" }}>
            ¿Ya tienes cuenta? <Link to="/">Iniciar sesión</Link>
          </p>

        </div>

      </div>

    </div>

  );

}

export default Register;