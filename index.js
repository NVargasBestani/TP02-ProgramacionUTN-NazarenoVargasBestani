const colaciones = ["Frutas", "Mate", "Galletas", "Tostadas", "Sandwich"];

colaciones.forEach((colacion) => {
  const elemento = document.createElement("p");
  elemento.textContent = colacion;
  elemento.classList.add("colacion");
  document.body.appendChild(elemento);
});

const boton = document.getElementById("boton");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {
  resultado.textContent =
    "Hay " + colaciones.length + " elementos en el arreglo";
});
