import { useEffect, useState } from "react";
import axios from "axios";
import { NumericFormat } from "react-number-format";
import { useNavigate, useParams } from "react-router-dom";
import { urlBase } from "../config";

export default function EditarEmpleado() {
  const { idEmpleado } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [sueldo, setSueldo] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        const { data } = await axios.get(`${urlBase}/${idEmpleado}`);
        setNombre(data?.nombre ?? "");
        setDepartamento(data?.departamento ?? "");
        setSueldo(data?.sueldo || 0);
      } catch (e) {
        setError("Error al cargar los datos del empleado");
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [idEmpleado]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const nombreOk = nombre.trim();
    const deptoOk = departamento.trim();
    const sueldoOk = Number(sueldo) || 0;

    if (!nombreOk || !deptoOk || sueldoOk <= 0) {
      setError(
        "Todos los campos son obligatorios y el sueldo debe ser mayor a cero",
      );
      return;
    }

    try {
      setEnviando(true);
      await axios.put(`${urlBase}/${idEmpleado}`, {
        nombre: nombreOk,
        departamento: deptoOk,
        sueldo: sueldoOk,
      });
      navigate("/");
    } catch (error) {
      setError("Error al agregar el empleado");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <strong>Editar Empleado #{idEmpleado}</strong>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={onSubmit} className="row g-3">
          <div className="col-md-6">
            <label htmlFor="nombre" className="form-label">
              Nombre
            </label>
            <input
              type="text"
              className="form-control"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Nombre Completo"
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="departamento" className="form-label">
              Departamento
            </label>
            <input
              type="text"
              className="form-control"
              id="departamento"
              value={departamento}
              onChange={(e) => setDepartamento(e.target.value)}
              placeholder="Area o departamento"
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="sueldo" className="form-label">
              Sueldo
            </label>
            <NumericFormat
              className="form-control"
              id="sueldo"
              value={sueldo}
              thousandSeparator=","
              decimalSeparator="."
              decimalScale={2}
              fixedDecimalScale
              allowNegative={false}
              prefix="Q"
              onValueChange={({ floatValue }) => setSueldo(floatValue ?? 0)}
            />
          </div>

          <div className="col-12 d-grid gap-2 d-md-flex">
            <button
              type="submit"
              className="btn btn-success"
              disabled={enviando}
            >
              {enviando ? "Guardando..." : "Guardar"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/")}
            >
              Regresar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
