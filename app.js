const pantalla = document.getElementById("resultado");
let value = "0";     // El visor inicia en cero
pantalla.value = value;
// 1. Agregar números
function addNumber(num) {
  if (value === "0") {
    value = num;             // Reemplaza el 0 inicial
  } else {
    value += num;
  }
  pantalla.value = value;
}
// 2. Agregar operadores
function addOperator(op) {

  const ultimo = value.slice(-1);
  // 1. Manejo del operador al inicio
  if (value === "0") {

    if (op === "-") {
      value = "0-";   // 
      pantalla.value = value;
      return;
    }

    alert("El formato usado no es válido!");
    return;
  }
  // 2. Evitar operadores dobles
  if (/[\+\-x/%]/.test(ultimo)) {

    // PERMITIR un "-" después de un operador, para indicar número negativo
    // Ejemplo válido: 5 + -3
    if (op === "-" && ultimo !== "-") {
      value += "-";
      pantalla.value = value;
      return;
    }

    // Cualquier otro operador después de otro operador → inválido
    alert("El formato usado no es válido!");
    return;
  }
  // 3. Agregar operador normalmente
  value += op;
  pantalla.value = value;
}
// 3. Agregar punto decimal
function addDecimal() {

  // Si el visor tiene solo 0 → permitir "0."
  if (value === "0") {
    value = "0.";
    pantalla.value = value;
    return;
  }

  // Si el último carácter es un operador, agregar "0."
  if (/[\+\-x/%]$/.test(value)) {
    value += "0.";
    pantalla.value = value;
    return;
  }

  // Obtener último número ingresado
  let partes = value.split(/[\+\-x/%]/);
  let ultimo = partes[partes.length - 1];

  // Si ya tiene punto, no agregar otro
  if (ultimo.includes(".")) return;

  // Agregar correctamente el punto
  value += ".";
  pantalla.value = value;
}
// 4. Cálculo final (=) 
function calcular() {
  try {
    if (value.trim() === "") {
      pantalla.value = "Error";
      value = "0";
      setTimeout(() => {
        pantalla.value = "0";
      }, 1000);
      return;
    }

    let expr = value;

    expr = expr.replace(/(\d+)([\+\-x/])(\d+)%/g, (_, a, op, b) => {
      return `${a}${op} (${b}/100)`;
    });

    expr = expr.replace(/x/g, "*");

    if (/[\+\-x/]$/.test(value)) {
      pantalla.value = "Error";
      value = "0";
      setTimeout(() => {
        pantalla.value = "0";
      }, 1000);
      return;
    }

    let resultado = eval(expr);

    if (!isFinite(resultado)) {
      pantalla.value = "Error";
      value = "0";
      setTimeout(() => {
        pantalla.value = "0";
      }, 1000);
      return;
    }

    pantalla.value = resultado;
    value = String(resultado);

    setTimeout(() => {
      value = "0";
      pantalla.value = "0";
    }, 8000);

  }
  catch (error) {
    pantalla.value = "Error";
    value = "0";
    setTimeout(() => {
      pantalla.value = "0";
    }, 1000);
  }
}
// 5. Borrar último carácter (←)
function deleteLast() {

  if (value.length <= 1) {
    value = "0";
  } else {
    value = value.slice(0, -1);
  }

  pantalla.value = value;
}
// 6. Borrar todo (C)
function clearAll() {
  value = "0";
  pantalla.value = "0";
}