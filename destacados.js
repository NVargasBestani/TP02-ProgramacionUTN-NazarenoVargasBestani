function seleccionar(tarjeta) {
  tarjeta.classList.toggle("seleccionada");

  const seleccionadas = document.querySelectorAll(
    ".tarjeta.seleccionada",
  ).length;
  document.getElementById("contador").textContent =
    "Tarjetas seleccionadas: " + seleccionadas;
}
