const form = document.querySelector("#brief");
const description = document.querySelector("#descricao");
const result = document.querySelector("#result");
const message = document.querySelector("#message");
const feedback = document.querySelector("#feedback");

description.addEventListener("input", () => {
  description.setCustomValidity("");
  result.hidden = true;
  feedback.textContent = "";
});

form.tipo.addEventListener("change", () => {
  result.hidden = true;
  feedback.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const details = description.value.trim();
  if (!details) {
    description.setCustomValidity("Descreva brevemente seu projeto.");
    description.reportValidity();
    return;
  }
  message.value = `Olá, TG Dev! Gostaria de pedir um orçamento.\n\nTipo de projeto: ${form.tipo.value}\n\nSobre o projeto: ${details}`;
  result.hidden = false;
  message.focus();
  feedback.textContent = "Mensagem pronta para copiar.";
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    feedback.textContent = "Mensagem copiada.";
  } catch {
    message.focus();
    message.select();
    feedback.textContent = "Mensagem selecionada. Use a opção de copiar do seu dispositivo.";
  }
});

document.querySelectorAll(".project-demo").forEach((demo) => {
  const controls = demo.querySelector(".demo-modes");
  const buttons = controls.querySelectorAll("button");
  controls.hidden = false;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      demo.dataset.mode = button.dataset.previewWidth;
      buttons.forEach((mode) => mode.setAttribute("aria-pressed", String(mode === button)));
    });
  });
});

document.querySelectorAll(".service-quote").forEach((link) => {
  link.addEventListener("click", () => {
    form.tipo.value = link.dataset.service;
    form.tipo.dispatchEvent(new Event("change"));
  });
});
