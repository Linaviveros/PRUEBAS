// Importamos useState para manejar valores de los inputs (estado local del componente).
import { useState } from "react"; // <-- estado de React

/**
 * Componente: UnitConverter
 * Conversión de Celsius a Fahrenheit usando F = C * 1.8 + 32
 */
export default function UnitConverter() { // <-- declara y exporta el componente
  // "celsius": texto que el usuario escribe en el input
  // "setCelsius": actualiza ese texto
  const [celsius, setCelsius] = useState<string>(""); // <-- estado del input Celsius

  // "fahrenheit": resultado de la conversión (string para mostrar)
  // "setFahrenheit": lo actualiza cuando el usuario convierte
  const [fahrenheit, setFahrenheit] = useState<string>(""); // <-- estado de salida Fahrenheit

  // Función que realiza la conversión cuando el usuario hace clic en "Convertir"
  const convert = () => { // <-- define la función de conversión
    const c = Number(celsius); // <-- convierte el texto del input Celsius a número
    const f = c * 1.8 + 32; // <-- aplica la fórmula Fahrenheit = Celsius*1.8 + 32
    // Si el resultado es un número finito, lo guardamos como string; si no, dejamos vacío.
    setFahrenheit(Number.isFinite(f) ? String(f) : ""); // <-- setea el valor de salida para mostrar
  }; // <-- cierra la función convert

  // Devuelve el JSX de la UI.
  return ( // <-- inicio del return JSX
    <div className="space-y-4"> {/* <-- contenedor con espaciado vertical */}
      <h1 aria-label="titulo-conversor" className="text-2xl font-bold"> {/* <-- título con aria-label para tests */}
        Conversor de Unidades (°C → °F) {/* <-- texto del título */}
      </h1> {/* <-- cierra h1 */}

      <div className="flex flex-col gap-3 max-w-sm"> {/* <-- sección de formulario en columna */}
        <label className="flex items-center gap-2"> {/* <-- fila para el input de Celsius */}
          <span>Celsius</span> {/* <-- etiqueta visual */}
          <input
            aria-label="input-celsius" // <-- aria-label que usan los tests
            type="number" // <-- tipo número (permite decimales según navegador)
            value={celsius} // <-- valor controlado por estado
            onChange={(e) => setCelsius(e.target.value)} // <-- actualiza estado con lo tecleado
            className="border rounded px-3 py-2 flex-1" // <-- estilos
            placeholder="°C" // <-- placeholder
          /> {/* <-- cierra input de Celsius */}
        </label> {/* <-- cierra label de Celsius */}

        <label className="flex items-center gap-2"> {/* <-- fila para el output de Fahrenheit */}
          <span>Fahrenheit</span> {/* <-- etiqueta visual */}
          <input
            aria-label="input-fahrenheit" // <-- aria-label para los tests
            type="text" // <-- tipo texto (sólo mostramos el resultado)
            readOnly // <-- no editable; sólo lectura
            value={fahrenheit} // <-- valor que renderiza el resultado
            className="border rounded px-3 py-2 flex-1 bg-slate-100" // <-- estilos
            placeholder="°F" // <-- placeholder
          /> {/* <-- cierra input Fahrenheit */}
        </label> {/* <-- cierra label Fahrenheit */}

        <button
          aria-label="btn-convertir" // <-- aria-label usado en pruebas para hacer clic
          onClick={convert} // <-- dispara la función convert cuando el usuario hace clic
          className="px-3 py-2 rounded bg-slate-900 text-white" // <-- estilos del botón
        >
          Convertir {/* <-- texto visible del botón */}
        </button> {/* <-- cierra botón */}
      </div> {/* <-- cierra contenedor del formulario */}
    </div> // <-- cierra contenedor principal
  ); // <-- cierra return JSX
} // <-- cierra componente
