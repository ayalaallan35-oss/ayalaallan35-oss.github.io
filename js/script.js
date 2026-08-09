const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "rgba(8,17,31,.95)";
    header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";
  } else {
    header.style.background = "rgba(8,17,31,.65)";
    header.style.boxShadow = "none";
  }
});

const input = document.getElementById("imageInput");
const preview = document.getElementById("previewImage");
const button = document.getElementById("analyzeBtn");
const progress = document.getElementById("progressBar");
const result = document.getElementById("result");

if (input) {
  input.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
      preview.src = URL.createObjectURL(file);

      result.innerHTML = "Imagen cargada correctamente.";

      progress.style.width = "0%";
    }
  });
}

if (button) {
  button.addEventListener("click", function () {
    progress.style.width = "0%";

    result.innerHTML = "Analizando imagen...";

    let porcentaje = 0;

    const intervalo = setInterval(() => {
      porcentaje += 5;

      progress.style.width = porcentaje + "%";

      if (porcentaje >= 100) {
        clearInterval(intervalo);

        result.innerHTML = `
                <strong>Resultado:</strong><br><br>

                🟢 Estado: Hoja saludable<br>

                🌡️ Temperatura: 28°C<br>

                💧 Humedad: 71%<br>

                📍 GPS: 14.3050, -90.7850
                `;
      }
    }, 100);
  });
}
