const navButtons = document.querySelectorAll(".nav-item");
const panels = document.querySelectorAll(".panel");
navButtons.forEach(button => button.addEventListener("click", () => {
  navButtons.forEach(item => item.classList.toggle("active", item === button));
  panels.forEach(panel => panel.classList.toggle("active", panel.id === button.dataset.panel));
}));

const seats = document.getElementById("seats");
seats.addEventListener("input", () => document.getElementById("seat-value").value = seats.value);

document.getElementById("save").addEventListener("click", () => {
  const feedback = document.getElementById("feedback");
  feedback.textContent = "✓ Changes saved. This is demo feedback; no data was sent.";
});

document.getElementById("pulse").addEventListener("click", () => {
  const box = document.getElementById("pulse-box");
  box.classList.remove("pulse");
  void box.offsetWidth;
  box.classList.add("pulse");
});

const answers = {
  fitts: ["Fitts's Law", "Review target size, distance, placement, and spacing. Test the task on the actual device."],
  hick: ["Hick-Hyman Law", "Group related options, show the most relevant choices first, and reveal advanced choices progressively. Do not hide necessary options."],
  feedback: ["Visibility of System Status", "Acknowledge the action immediately, show progress when needed, and communicate success or failure clearly."],
  proximity: ["Gestalt Law of Proximity", "Adjust spacing so related labels, values, controls, and actions are visually grouped."],
  progressive: ["Progressive Disclosure", "Show the essential settings first and reveal advanced controls when the user asks for them."],
  recognition: ["Recognition over Recall", "Show recent values, suggestions, labels, and contextual choices so users do not need to remember hidden information."]
};
document.getElementById("problem").addEventListener("change", event => {
  const [title, description] = answers[event.target.value];
  document.getElementById("answer").innerHTML = `<strong>${title}</strong><p>${description}</p>`;
});
