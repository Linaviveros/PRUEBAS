// Importamos useEffect para efectos de ciclo de vida y useState para el contador.
import { useEffect, useState } from "react"; // <-- hooks de React

/**
 * Componente: ClickCounter
 * - Muestra un botón con un contador de clics.
 * - Persiste el valor en localStorage bajo la clave "clickCount".
 */

// Definimos una constante para la clave de almacenamiento.
const STORAGE_KEY = "clickCount"; // <-- nombre de la clave en localStorage

export default function ClickCounter() { // <-- declara y exporta el componente
  // "count" almacena el valor actual del contador.
  // "setCount" actualiza ese valor.
  const [count, setCount] = useState<number>(0); // <-- estado del contador

  // Efecto de carga inicial: se ejecuta una sola vez al montar el componente.
  useEffect(() => { // <-- inicia el efecto de montaje
    const raw = window.localStorage.getItem(STORAGE_KEY); // <-- intenta leer "clickCount" del storage
    if (raw != null) { // <-- si existe algún valor guardado
      const n = Number(raw); // <-- convierte el string leído a número
      if (Number.isFinite(n)) setCount(n); // <-- si es un número válido, inicializa el contador con ese valor
    } // <-- cierra el if de existencia
  }, []); // <-- dependencias vacías: sólo al montar

  // Efecto de guardado: cada vez que "count" cambia, persistimos el nuevo valor.
  useEffect(() => { // <-- inicia el efecto de persistencia
    window.localStorage.setItem(STORAGE_KEY, String(count)); // <-- guarda el contador como string
  }, [count]); // <-- dependencia: se ejecuta cuando cambia "count"

  // Retorno del JSX
  return ( // <-- inicio return JSX
    <div className="space-y-4"> {/* <-- contenedor con espaciado */}
      <h1 aria-label="titulo-counter" className="text-2xl font-bold"> {/* <-- título accesible para pruebas */}
        Contador de Clics con Almacenamiento {/* <-- texto del título */}
      </h1> {/* <-- cierra h1 */}
      <button
        aria-label="btn-contador" // <-- aria-label usado por los tests para localizar el botón
        onClick={() => setCount((c) => c + 1)} // <-- incrementa el contador de forma segura (usa el valor previo)
        className="px-4 py-2 rounded bg-slate-900 text-white" // <-- estilos
      >
        Clics: <span aria-label="valor-contador">{count}</span> {/* <-- muestra el valor actual y expone un aria-label para tests */}
      </button> {/* <-- cierra botón */}
    </div> // <-- cierra contenedor principal
  ); // <-- cierra return JSX
} // <-- cierra componente
