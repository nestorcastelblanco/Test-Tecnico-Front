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
    foto: "",
    preview: "",
  });

  const [editId, setEditId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [filtroMarca, setFiltroMarca] = useState("");
  const [filtroAnio, setFiltroAnio] = useState("");

  const navigate = useNavigate();

  const cargarAutos = async (params = {}) => {
    try {
      const response = await api.get("/cars", { params });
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
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFotoSimulada = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        foto: reader.result,
        preview: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const limpiarFormulario = () => {
    setForm({
      marca: "",
      modelo: "",
      anio: "",
      placa: "",
      color: "",
      foto: "",
      preview: "",
    });
    setEditId(null);
  };

  const aplicarFiltros = async () => {
    await cargarAutos({
      search: busqueda || undefined,
      marca: filtroMarca || undefined,
      anio: filtroAnio || undefined,
    });
  };

  const limpiarFiltros = async () => {
    setBusqueda("");
    setFiltroMarca("");
    setFiltroAnio("");
    await cargarAutos();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      marca: form.marca,
      modelo: form.modelo,
      anio: Number(form.anio),
      placa: form.placa,
      color: form.color,
      foto: form.foto,
    };

    try {
      if (editId) {
        await api.put(`/cars/${editId}`, payload);
        setMensaje("Auto actualizado correctamente");
      } else {
        await api.post("/cars", payload);
        setMensaje("Auto agregado correctamente");
      }

      limpiarFormulario();
      await aplicarFiltros();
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
      foto: car.foto || "",
      preview: car.foto || "",
    });
    setEditId(car.id);
    setMensaje("Editando vehículo seleccionado");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/cars/${id}`);
      setMensaje("Auto eliminado correctamente");
      await aplicarFiltros();
    } catch (error) {
      setMensaje(error.response?.data?.message || "Error al eliminar auto");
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
              <button
                type="button"
                className="btn-secondary"
                onClick={limpiarFormulario}
              >
                Limpiar formulario
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleLogout}
              >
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

            <div className="input-group">
              <label>Foto</label>
              <input type="file" accept="image/*" onChange={handleFotoSimulada} />

              {form.preview && (
                <div style={{ marginTop: "10px" }}>
                  <img
                    src={form.preview}
                    alt="Vista previa"
                    style={{
                      width: "120px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: "6px",
                      border: "1px solid #ddd",
                    }}
                  />
                </div>
              )}
            </div>

            <div className="input-group" style={{ alignSelf: "end" }}>
              <button type="submit" className="btn-primary">
                {editId ? "Actualizar auto" : "Guardar auto"}
              </button>
            </div>
          </form>

          {mensaje && <div className="message">{mensaje}</div>}

          <h2 className="section-title">Búsqueda y filtros</h2>

          <div className="form-grid" style={{ marginBottom: "20px" }}>
            <div className="input-group">
              <label>Buscar por placa o modelo</label>
              <input
                type="text"
                placeholder="Ej: ABC123 o Corolla"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Filtrar por marca</label>
              <input
                type="text"
                placeholder="Ej: Mazda"
                value={filtroMarca}
                onChange={(e) => setFiltroMarca(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Filtrar por año</label>
              <input
                type="number"
                placeholder="Ej: 2022"
                value={filtroAnio}
                onChange={(e) => setFiltroAnio(e.target.value)}
              />
            </div>

            <div
              className="input-group"
              style={{ alignSelf: "end", display: "flex", gap: "10px" }}
            >
              <button
                type="button"
                className="btn-primary"
                onClick={aplicarFiltros}
              >
                Buscar
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={limpiarFiltros}
              >
                Limpiar filtros
              </button>
            </div>
          </div>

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
                  <th>Foto</th>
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
                        {car.foto ? (
                          <img
                            src={car.foto}
                            alt="Auto"
                            style={{
                              width: "80px",
                              height: "60px",
                              objectFit: "cover",
                              borderRadius: "5px",
                              border: "1px solid #ddd",
                            }}
                          />
                        ) : (
                          "Sin imagen"
                        )}
                      </td>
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
                    <td colSpan="7" className="empty">
                      No hay resultados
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