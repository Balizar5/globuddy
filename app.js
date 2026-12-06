"use strict";

const form = document.querySelector("#exchange-form");
const output = document.querySelector("#card-output");
const cardText = document.querySelector("#card-text");
const status = document.querySelector("#copy-status");

form.addEventListener("input", () => {
  output.hidden = true;
  cardText.value = "";
  status.textContent = "";
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const lines = [
    "GLOBUDDY · Karta wymiany szkolnej",
    "",
    "Cześć! Zapraszamy Waszą klasę do wspólnego spotkania.",
    "",
    "Język spotkania: " + data.get("language"),
    "Wspólny temat: " + data.get("topic"),
    "Pomysł na początek: " + data.get("idea")
  ];
  const email = data.get("email").trim();
  if (email) lines.push("Kontakt do szkoły lub opiekuna: " + email);
  cardText.value = lines.join("\n");
  output.hidden = false;
  status.textContent = "";
  cardText.focus();
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cardText.value);
    status.textContent = "Karta skopiowana.";
  } catch {
    cardText.focus();
    cardText.select();
    status.textContent = "Tekst zaznaczony. Możesz go teraz skopiować ręcznie.";
  }
});

document.querySelector("#download").addEventListener("click", () => {
  const blob = new Blob([cardText.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "globuddy-karta-wymiany.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Rozpoczęto pobieranie karty.";
});
