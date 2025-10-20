document.addEventListener("DOMContentLoaded", () => {
  // Cargar header
  fetch("componentes/header.html")
    .then(response => {
      if (!response.ok) throw new Error("No se pudo cargar el header");
      return response.text();
    })
    .then(data => {
      document.getElementById("header").innerHTML = data;
    })
    .catch(error => console.error(error));

  // Cargar footer
  fetch("componentes/footer.html")
    .then(response => {
      if (!response.ok) throw new Error("No se pudo cargar el footer");
      return response.text();
    })
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    })
    .catch(error => console.error(error));
});
