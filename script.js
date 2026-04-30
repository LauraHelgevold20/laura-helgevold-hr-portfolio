const editableNodes = document.querySelectorAll("[contenteditable][data-storage-key]");
const themeToggle = document.querySelector("#themeToggle");
const timelineButtons = document.querySelectorAll(".timeline-item");
const resumePanels = document.querySelectorAll(".resume-panel");
const skillButtons = document.querySelectorAll("#skillTags button");
const projectCards = document.querySelectorAll(".project-card");
const copyEmail = document.querySelector("#copyEmail");
const emailInput = document.querySelector("#emailInput");
const copyStatus = document.querySelector("#copyStatus");
const downloadSummary = document.querySelector("#downloadSummary");

editableNodes.forEach((node) => {
  const key = node.dataset.storageKey;
  const savedValue = localStorage.getItem(key);

  if (savedValue) {
    node.textContent = savedValue;
  }

  node.addEventListener("input", () => {
    localStorage.setItem(key, node.textContent.trim());
  });
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

timelineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const panelId = button.dataset.panel;

    timelineButtons.forEach((item) => item.classList.toggle("active", item === button));
    resumePanels.forEach((panel) => panel.classList.toggle("active", panel.id === panelId));
  });
});

skillButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    const isActive = button.classList.toggle("active");

    skillButtons.forEach((item) => {
      if (item !== button) item.classList.remove("active");
    });

    projectCards.forEach((card) => {
      const matches = card.dataset.category.includes(filter);
      card.classList.toggle("is-muted", isActive && !matches);
    });
  });
});

copyEmail.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailInput.value);
    copyStatus.textContent = "Copied to clipboard.";
  } catch {
    emailInput.select();
    copyStatus.textContent = "Email selected.";
  }
});

downloadSummary.addEventListener("click", () => {
  const lines = [
    document.querySelector("[data-storage-key='name']").textContent.trim(),
    document.querySelector("[data-storage-key='headline']").textContent.trim(),
    "",
    "Contact",
    `Email: ${emailInput.value}`,
    "LinkedIn: linkedin.com/in/laura-helgevold-575775189",
    "",
    "Resume Highlights",
    `- ${document.querySelector("[data-storage-key='impact']").textContent.trim()}`,
    `- ${document.querySelector("[data-storage-key='leadership']").textContent.trim()}`,
    `- ${document.querySelector("[data-storage-key='systems']").textContent.trim()}`,
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "portfolio-summary.txt";
  link.click();
  URL.revokeObjectURL(url);
});
