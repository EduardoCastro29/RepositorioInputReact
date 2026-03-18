import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";

import "./App.css";
import InputText from "./assets/components/InputText";
import Boton from "./assets/components/Boton";

function App() {
  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const Suma = () => {
    let sumatoria = numero1 + numero2;
    setResultado(sumatoria);
  };

  const Resta = () => {
    let resta = numero1 - numero2;
    setResultado(resta);
  };

  const Multiplicacion = () => {
    let multiplicacion = numero1 * numero2;
    setResultado(multiplicacion);
  };

  const Division = () => {
    let division = numero1 / numero2;
    setResultado(division);
  };


  // Crear la funcion para guardar las tareas

  const agregarTarea = () => {
    if (tarea.trim() !== "") {
      setTareas([...tareas, tarea]);
      setTarea("");
    }
  };

  // Codigo para el TODO: Administrador de tareas
  const [ tarea, setTarea ] = useState("");
  
  const [tareas, setTareas ] = useState([]);

  return (
    <>
      <div className="contenedor2">
        <h1>Ejemplo de uso del Hook UseState</h1>
        <h2>Suma</h2>

        <div className="contenedor">
          <InputText
            label="Ingrese numero 1"
            placeholder="Ingrese numero1"
            type="number"
            onChange={(e) => setNumero1(Number(e.target.value))}
            value={numero1}
          />
        </div>
        <div className="contenedor">
          <InputText
            label="Ingrese numero 2"
            placeholder="Ingrese numero 2"
            type="number"
            onChange={(e) => setNumero2(Number(e.target.value))}
            value={numero2}
          />
        </div>

        <div className="botones">
          <Boton label="Sumar" onClick={Suma} />

          <Boton label="Resta" onClick={Resta} />
          <Boton label="Multiplicacion" onClick={Multiplicacion} />

          <Boton label="Division" onClick={Division} />
        </div>

        <h2>Resultado: {resultado}</h2>
      </div>

      <h1>TODO: Administrador de tareas</h1>

      <InputText
        label="Ingrese tarea"
        placeholder="Ingrese tarea"
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        type="text"
      />

      <Boton label="Agregar tarea" onClick={agregarTarea} />

      <h2>Lista de tareas: </h2>
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea}</li>
        ))}
      </ul>

    </>
  );
}

export default App;
