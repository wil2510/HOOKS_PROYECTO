import { useState } from "react";

function Registro_usuario() {
  const [nombre, setNombre] = useState("");
  const enviarFormulario = (E) => {
    E.preventDefault();
    alert("Usuario registrado: " + nombre);
  };
  return (
    <div className="contenedor">
      <h1>Registro Usuario</h1>
      <form onSubmit={enviarFormulario}>
        <p>Nombre: {nombre}</p>
        <input
          type="text"
          placeholder="Escribe tu nombre"
          value={nombre}
          onChange={(E) => setNombre(E.target.value)}
        />       
      </form>
    </div>
  );
}

export default Registro_usuario;
