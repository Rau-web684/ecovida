const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const name = document.querySelector("#nombre").value.trim();
  feedback.textContent = `Gracias, ${name}. Tus datos fueron validados correctamente.`;
  form.reset();
});
