const form = document.querySelector("#brief");
const description = document.querySelector("#descricao");
const result = document.querySelector("#result");
const message = document.querySelector("#message");
const feedback = document.querySelector("#feedback");

form.addEventListener("input", () => {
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
  const currentSite = form.elements.namedItem("site-atual").value.trim();
  const deadline = form.elements.namedItem("prazo").value.trim();
  if (currentSite) message.value += `\n\nSite atual: ${currentSite}`;
  if (deadline) message.value += `\n\nPrazo desejado: ${deadline}`;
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

const projectDialog = document.querySelector(".project-dialog");
const dialogTitle = document.querySelector("#project-dialog-title");
const dialogContent = projectDialog.querySelector(".project-dialog-content");
let dialogTrigger;

projectDialog.querySelector(".project-dialog-close").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("close", () => {
  dialogContent.replaceChildren();
  dialogTrigger?.focus();
});

document.querySelectorAll(".project-demo").forEach((demo) => {
  const controls = demo.querySelector(".demo-modes");
  const buttons = controls.querySelectorAll("[data-preview-width]");
  controls.hidden = false;
  demo.querySelector(".demo-expand").addEventListener("click", (event) => {
    const preview = demo.querySelector(".project-preview");
    const frame = document.createElement("iframe");
    frame.title = preview.title;
    frame.src = preview.src;
    dialogTitle.textContent = demo.closest(".project-story").querySelector("h3").textContent;
    dialogTrigger = event.currentTarget;
    dialogContent.replaceChildren(frame);
    projectDialog.showModal();
  });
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

const projectFormats = {
  institucional: {
    type: "Site institucional",
    description: "Reúna o que sua empresa oferece, para quem e como entrar em contato.",
  },
  landing: {
    type: "Landing page",
    description: "Apresente uma oferta ou campanha em uma página focada na ação que você espera do visitante.",
  },
  reformulacao: {
    type: "Reformulação de site",
    description: "Revise a estrutura, a experiência no celular e o visual do site que sua empresa já usa.",
  },
};
const plannerOptions = document.querySelector(".planner-options");
const plannerResult = document.querySelector("#planner-result");
const plannerTitle = plannerResult.querySelector("h3");
const plannerDescription = plannerResult.querySelector("p");
const plannerQuote = document.querySelector("#planner-quote");

function updateProjectFormat() {
  const format = projectFormats[plannerOptions.querySelector("input:checked").value];
  plannerTitle.textContent = format.type;
  plannerDescription.textContent = format.description;
  plannerQuote.dataset.service = format.type;
}

plannerOptions.addEventListener("change", updateProjectFormat);
updateProjectFormat();

const projectLinks = new Map(
  [...document.querySelectorAll(".project-index a")].map((link) => [link.hash.slice(1), link]),
);
let activeProject;
const visibleProjects = new Set();
const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) visibleProjects.add(target);
    else visibleProjects.delete(target);
  });
  const nextProject = [...visibleProjects].sort((a, b) =>
    a.getBoundingClientRect().top - b.getBoundingClientRect().top
  )[0];
  if (nextProject === activeProject) return;
  if (activeProject) {
    projectLinks.get(activeProject.id).removeAttribute("aria-current");
    activeProject.classList.remove("is-current");
  }
  activeProject = nextProject;
  if (activeProject) {
    projectLinks.get(activeProject.id).setAttribute("aria-current", "location");
    activeProject.classList.add("is-current");
  }
}, { rootMargin: "-90px 0px -140px 0px" });

projectLinks.forEach((link, id) => projectObserver.observe(document.getElementById(id)));

const sculpture = document.querySelector(".sculpture");
const interactiveMotion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
function resetOrbitOffset() {
  sculpture.style.removeProperty("--orbit-x");
  sculpture.style.removeProperty("--orbit-y");
}
sculpture.addEventListener("pointermove", (event) => {
  if (!interactiveMotion.matches || event.pointerType !== "mouse") return;
  const { left, top, width, height } = sculpture.getBoundingClientRect();
  sculpture.style.setProperty("--orbit-x", `${((event.clientX - left) / width - .5) * 28}px`);
  sculpture.style.setProperty("--orbit-y", `${((event.clientY - top) / height - .5) * 28}px`);
});
sculpture.addEventListener("pointerleave", resetOrbitOffset);
interactiveMotion.addEventListener("change", resetOrbitOffset);

const showcaseTabs = document.querySelector(".showcase-tabs");
const showcaseButtons = [...showcaseTabs.querySelectorAll('[role="tab"]')];
const showcasePanels = showcaseButtons.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function selectShowcase(index) {
  showcaseButtons.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    showcasePanels[position].hidden = !selected;
  });
}

showcaseTabs.hidden = false;
showcaseButtons.forEach((tab, index) => {
  tab.addEventListener("click", () => selectShowcase(index));
  tab.addEventListener("keydown", (event) => {
    const last = showcaseButtons.length - 1;
    const destinations = { ArrowLeft: index ? index - 1 : last, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectShowcase(next);
    showcaseButtons[next].focus();
  });
});
