import React, { useEffect, useState } from "react";
import axios from "axios";
import { NumericFormat } from "react-number-format";
import { urlBase } from "../config";
import { Link } from "react-router-dom";

export default function ListadoEmpleados() {
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [eliminandoId, setEliminandoId] = useState(null);

  const cargar = async () => {
    try {
      const { data } = await axios.get(urlBase);
      setEmpleados(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Error al cargar los empleados: " + err.message);
    }
  };

  useEffect(() => {
    const boot = async () => {
      setCargando(true);
      await cargar();
      setCargando(false);
    };
    boot();
  }, []);

  const eliminar = async (idEmpleado) => {
    const ok = window.confirm("¿Confirma que desea eliminar este empleado?");
    if (!ok) return

    try{
      setEliminandoId(idEmpleado);
      await axios.delete(`${urlBase}/${idEmpleado}`);
      await cargar();
    } catch(e){
      alert('No se pudo eliminar al empleado.'+e.message);
    } finally {
      setEliminandoId(null);
    }
  }

  if (cargando) {
    return <div className="text-secondary">Cargando empleados...</div>;
  }

  if (error) {
    return <div className="text-danger">Error: {error}</div>;
  }

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="card-title">Listado de Empleados</h5>
      </div>
      <div className="card-body">
        {empleados.length === 0 ? (
          <div className="text-secondary mb-0">
            No hay empleados registrados.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-sm table-hover table-striped table-middle">
              <thead>
                <tr>
                  <th style={{ width: 50 }}>ID</th>
                  <th>Nombre</th>
                  <th>Departamento</th>
                  <th style={{ width: 160 }}>Sueldo</th>
                  <th style={{ width: 170 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empleados.map((empleado) => (
                  <tr key={empleado.idEmpleado}>
                    <td>{empleado.idEmpleado}</td>
                    <td>{empleado.nombre}</td>
                    <td>{empleado.departamento}</td>
                    <td>
                      <NumericFormat
                        value={empleado.sueldo}
                        displayType="text"
                        thousandSeparator=","
                        decimalSeparator="."
                        prefix="Q"
                        decimalScale={2}
                        fixedDecimalScale
                      />
                    </td>
                    <td>
                      <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                        <Link
                          to={`/editar/${empleado.idEmpleado}`}
                          className="btn btn-primary btn-sm me-2"
                        >
                          Editar
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => 
                            eliminar(empleado.idEmpleado)}
                          disabled={eliminandoId === empleado.idEmpleado}
                        >
                          {eliminandoId === empleado.idEmpleado
                            ? "Eliminando..."
                            : "Eliminar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
