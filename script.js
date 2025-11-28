// js/script.js

// --- Paso 1: Declaración de variables (ejemplo)
// Puedes cambiar estos valores o tomar desde inputs en la UI.
let valorA = 0;
let valorB = 0;
let oper = "suma"; // puede ser "suma", "resta", "multiplicacion", "division"

// --- Paso 2: Función para realizar operaciones
/**
 * realizarOperacion
 * @param {number} num1
 * @param {number} num2
 * @param {string} operacion - "suma" | "resta" | "multiplicacion" | "division"
 * @returns {number|string} resultado o mensaje de error
 */
function realizarOperacion(num1, num2, operacion) {
  // Validar que num1 y num2 sean números
  const a = Number(num1);
  const b = Number(num2);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return "Error: los valores deben ser números.";
  }

  // Estructura condicional solicitada
  if (operacion === "suma") {
    return a + b;
  } else if (operacion === "resta") {
    return a - b;
  } else if (operacion === "multiplicacion") {
    return a * b;
  } else if (operacion === "division") {
    if (b === 0) return "Error: división por cero";
    return a / b;
  } else {
    return "Error: operación desconocida";
  }
}

// --- Código para conectar con la UI (index.html)
document.addEventListener("DOMContentLoaded", () => {
  const inNum1 = document.getElementById("num1");
  const inNum2 = document.getElementById("num2");
  const selOperacion = document.getElementById("operacion");
  const btn = document.getElementById("calcularBtn");
  const resSpan = document.getElementById("resValor");

  btn.addEventListener("click", () => {
    const n1 = inNum1.value;
    const n2 = inNum2.value;
    const op = selOperacion.value;

    const resultado = realizarOperacion(n1, n2, op);
    resSpan.textContent = resultado;
  });
});

// --- Ejemplos de uso en consola (puedes borrarlos si quieres):
// console.log(realizarOperacion(3, 2, "suma")); // 5
// console.log(realizarOperacion(10, 4, "resta")); // 6
// console.log(realizarOperacion(6, 3, "multiplicacion")); // 18
// console.log(realizarOperacion(8, 2, "division")); // 4