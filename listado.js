const colaciones = [
  {
    nombre: "Frutas",
    categoria: "fruta",
  },
  {
    nombre: "Manzana",
    categoria: "fruta",
  },
  {
    nombre: "Mate",
    categoria: "bebida",
  },
  {
    nombre: "Galletas",
    categoria: "snack",
  },
  {
    nombre: "Tostadas",
    categoria: "snack",
  },
  {
    nombre: "Sandwich",
    categoria: "snack",
  },
];

const contenedor = document.getElementById("contenedor");

const mostrarElementos = (lista) => {
  contenedor.innerHTML = "";

  lista.forEach((item) => {
    contenedor.innerHTML += `
      <div class="tarjeta">
        <h3>${item.nombre}</h3>
        <p>${item.categoria}</p>
      </div>
    `;
  });
};

mostrarElementos(colaciones);

document.getElementById("botonTodos").addEventListener("click", () => {
  mostrarElementos(colaciones);
});

document.getElementById("botonFrutas").addEventListener("click", () => {
  const frutas = colaciones.filter((item) => item.categoria === "fruta");

  mostrarElementos(frutas);
});
