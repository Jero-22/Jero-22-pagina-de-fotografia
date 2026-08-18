document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const alertBox = document.getElementById("formAlert");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const action = form.getAttribute("action");

    try {
      const response = await fetch(action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        alertBox.className = "alert alert-success";
        alertBox.textContent = "✅ ¡Tu mensaje fue enviado correctamente!";
        alertBox.classList.remove("d-none");
        form.reset();
      } else {
        throw new Error("Error al enviar");
      }
    } catch {
      alertBox.className = "alert alert-danger";
      alertBox.textContent = "❌ Ocurrió un error al enviar el mensaje. Inténtalo nuevamente.";
      alertBox.classList.remove("d-none");
    }
  });
});
