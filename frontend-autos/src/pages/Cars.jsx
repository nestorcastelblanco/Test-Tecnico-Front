import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Cars() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    anio: "",
    placa: "",
    color: "",
  });
  const [editId, setEditId] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const cargarAutos = async () => {
    try {
      const response = await api.get("/cars");
      setCars(response.data);
    } catch (error) {
      setMensaje(error.response?.data?.message || "Error al cargar autos");
    }
  };

  useEffect(() => {
    const fetchCars = async () => {
      await cargarAutos();
    };
    fetchCars();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const limpiarFormulario = () => {
    setForm({
      marca: "",
      modelo: "",
      anio: "",
      placa: "",
      color: "",
    });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      anio: Number(form.anio),
    };

    try {
      if (editId) {
        await api.put(`/cars/${editId}`, payload);
        setMensaje("Vehiculo actualizado correctamente");
      } else {
        await api.post("/cars", payload);
        setMensaje("Vehiculo agregado correctamente");
      }

      limpiarFormulario();
      await cargarAutos();
    } catch (error) {
      setMensaje(error.response?.data?.message || "Error al guardar auto");
    }
  };

  const handleEdit = (car) => {
    setForm({
      marca: car.marca,
      modelo: car.modelo,
      anio: car.anio,
      placa: car.placa,
      color: car.color,
    });
    setEditId(car.id);
    setMensaje("Editando vehículo seleccionado");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/cars/${id}`);
      setMensaje("Vehiculo eliminado correctamente");
      await cargarAutos();
    } catch (error) {
      setMensaje(error.response?.data?.message || "Error al eliminar Vehiculo ");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="page">
        <div className="card">
          <div className="topbar">
            <div>
              <span className="badge">Panel principal</span>
              <h1>Gestión de Autos</h1>
              <p>Consulta, registra, edita y elimina vehículos de tu cuenta.</p>
            </div>

            <div className="actions">
              <button className="btn-secondary" onClick={limpiarFormulario}>
                Limpiar formulario
              </button>
              <button className="btn-danger" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </div>
          </div>

          <h2 className="section-title">
            {editId ? "Editar vehículo" : "Registrar vehículo"}
          </h2>

          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Marca</label>
              <input
                name="marca"
                placeholder="Ej: Mazda"
                value={form.marca}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Modelo</label>
              <input
                name="modelo"
                placeholder="Ej: 3 Touring"
                value={form.modelo}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Año</label>
              <input
                name="anio"
                type="number"
                placeholder="Ej: 2022"
                value={form.anio}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Placa</label>
              <input
                name="placa"
                placeholder="Ej: ABC123"
                value={form.placa}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Color</label>
              <input
                name="color"
                placeholder="Ej: Rojo"
                value={form.color}
                onChange={handleChange}
              />
            </div>

            <div className="input-group" style={{ alignSelf: "end" }}>
              <button type="submit" className="btn-primary">
                {editId ? "Actualizar auto" : "Guardar auto"}
              </button>
            </div>
          </form>

          {mensaje && <div className="message">{mensaje}</div>}

          <h2 className="section-title">Listado de vehículos</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Marca</th>
                  <th>Modelo</th>
                  <th>Año</th>
                  <th>Placa</th>
                  <th>Color</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cars.length > 0 ? (
                  cars.map((car) => (
                    <tr key={car.id}>
                      <td>{car.marca}</td>
                      <td>{car.modelo}</td>
                      <td>{car.anio}</td>
                      <td>{car.placa}</td>
                      <td>{car.color}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => handleEdit(car)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="btn-danger"
                            onClick={() => handleDelete(car.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty">
                      No hay autos registrados
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cars;