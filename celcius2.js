const inputCelsius = document.getElementById("celsius");
const btnConvertir = document.getElementById("convertir");
const resultadoF = document.getElementById("resultadoF");
const resultadoK = document.getElementById("resultadoK");
const mensajeError = document.getElementById("error");


btnConvertir.addEventListener("click", function() {

  mensajeError.textContent = "";
  resultadoF.textContent = "";
  resultadoK.textContent = "";

  const temperaturaC = Number(inputCelsius.value);

  
  if (isNaN(temperaturaC)) {
    mensajeError.textContent = "Porfavor ingresa un numero valido, solo numeros";
    return;
  }

  // --- Calculamos Fahrenheit y Kelvin
  const temperaturaF = (temperaturaC * 9/5) + 32;
  const temperaturaK = temperaturaC + 273.15;

  // --- Mostramos los resultados 
  resultadoF.textContent = `Grados Fahrenheit: ${temperaturaF}`;
  resultadoK.textContent = `Grados Kelvin: ${temperaturaK}`;
});


