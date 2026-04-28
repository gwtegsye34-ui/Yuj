const symptoms = [
  "Pelvic pain", "Irregular bleeding", "Bloating", "Cramping", "Breast tenderness",
  "Fatigue", "Mood changes", "Discharge changes", "Headaches", "Sleep disruption"
];

const chips = document.getElementById("chips");
const log = document.getElementById("chat-log");
const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");

symptoms.forEach((s) => {
  const tag = document.createElement("span");
  tag.className = "chip";
  tag.textContent = s;
  chips.appendChild(tag);
});

function push(role, text) {
  const p = document.createElement("p");
  p.className = `msg ${role}`;
  p.textContent = `${role === "user" ? "You" : "AuraGyn"}: ${text}`;
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
}

push("bot", "Hi, I'm AuraGyn. Tell me your symptoms and I can suggest gentle next steps to discuss with your clinician.");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  push("user", text);

  const reply = text.toLowerCase().includes("pain")
    ? "I hear you. Track pain location, intensity (0-10), and duration. If pain is severe or sudden, seek urgent care now."
    : "Thanks for sharing. Keep tracking timing, severity, and cycle day. I can help generate questions for your OB-GYN visit.";

  setTimeout(() => push("bot", reply), 250);
  input.value = "";
});

document.getElementById("start-btn").addEventListener("click", () => {
  input.focus();
  push("bot", "Great — let's begin. What's your top concern today?");
});
