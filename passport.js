"use strict";

const byId = id => document.getElementById(id);
const picker = byId("picker");
const route = byId("passport-page");
const list = byId("country-list");
const calendar = byId("calendar");
const mission = byId("mission");
const previewToggle = byId("preview-toggle");
const storageKey = "globuddy-passports-v1";
const dayLength = 86400000;
const phases = [
  ["Pierwszy dzień", "Nowe miejsce", "Spotkanie", "Ślad historii", "Znana postać", "Spacer", "Przy stole", "Zabytek", "W mieście", "W naturze", "Znana postać", "Codzienność", "Przy stole", "Kultura", "Pożegnanie"],
  ["Powitanie gościa", "Pocztówka", "Pierwsze spotkanie", "Oś czasu", "Przedstaw bohatera", "Pytanie na spacerze", "Rozmowa przy stole", "Spacer z mapą", "Wolniejsze tempo", "Pytanie o przyrodę", "Prezentacja postaci", "W drodze", "Wspólne zainteresowania", "Spotkanie klas", "Ostatnia pocztówka"]
];
const actions = [
  "Wyobraź sobie, że przybywa gość z klasy partnerskiej. Powiedz zwrot na głos i dodaj jedno zdanie o dzisiejszym miejscu.",
  "Opisz dzisiejszą ciekawostkę własnymi słowami. Zmieszcz ją w dwóch krótkich zdaniach, jak na pocztówce.",
  "Wymyśl krótki dialog z dwiema odpowiedziami. Użyj zwrotu w pierwszej wypowiedzi.",
  "Zapisz datę lub okres z ciekawostki. Dopisz, komu opowiesz o tym w klasie partnerskiej.",
  "Przedstaw poznaną osobę w dwóch zdaniach. Powiedz też, którą część jej historii chcesz poznać lepiej.",
  "Wyobraź sobie, że pokazujesz znajomym to miejsce. Użyj dzisiejszego zwrotu w krótkiej rozmowie.",
  "Ułóż jedną propozycję do jadłospisu na spotkanie klas. Powiedz dzisiejszy zwrot jako gość przy stole.",
  "Wskaż poznane miejsce na mapie. Odegraj krótką rozmowę o tym, jak się tam dostać.",
  "Przygotuj jedno pytanie dla osoby, która zna to miejsce. Przećwicz zwrot do rozmowy, zanim je zadasz.",
  "Porównaj opisany krajobraz z miejscem, które znasz. Nazwij jedną rzecz, którą chciałbyś tam zobaczyć.",
  "Ułóż trzyzdaniową prezentację o poznanej osobie. Przećwicz, jak poprosisz partnera o pomoc.",
  "Pomyśl, jak opiszesz ten zwyczaj lub element codzienności grupie z innego kraju. Przećwicz dzisiejsze pytanie.",
  "Opowiedz o ulubionym daniu bohatera i jednym zainteresowaniu. Użyj dzisiejszego wyrażenia w rozmowie.",
  "Przygotuj powitanie dla klasy partnerskiej. Po powitaniu dodaj ciekawostkę o poznanej osobie lub zwyczaju.",
  "Wybierz wspomnienie z miesiąca i opowiedz je w dwóch zdaniach. Dodaj do niego pożegnanie w języku bohatera."
];

let passports = {};
let countryId = null;
let day = 1;
let preview = false;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  for (const id of Object.keys(countries)) {
    const item = saved?.[id];
    if (Number.isFinite(item?.started) && item.started > 0) {
      passports[id] = {
        started: item.started,
        done: Array.isArray(item.done) ? [...new Set(item.done.filter(n => Number.isInteger(n) && n >= 1 && n <= 30))] : []
      };
    }
  }
} catch {
  byId("storage-warning").hidden = false;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(passports));
  } catch {
    byId("storage-warning").hidden = false;
  }
}

function unlocked(id) {
  const elapsed = Math.max(0, Date.now() - passports[id].started);
  return Math.min(30, Math.floor(elapsed / dayLength) + 1);
}

function node(tag, value, className) {
  const el = document.createElement(tag);
  if (value) el.textContent = value;
  if (className) el.className = className;
  return el;
}

function button(label, className, handler) {
  const el = node("button", label, className);
  el.type = "button";
  el.addEventListener("click", handler);
  return el;
}

function showPicker(focus = false) {
  list.replaceChildren();
  for (const [id, country] of Object.entries(countries)) {
    const card = button("", "country", () => selectCountry(id));
    const flag = node("span", country.flag, "flag");
    flag.setAttribute("aria-hidden", "true");
    card.append(flag, node("strong", country.name), node("span", country.role), node("span", passports[id] ? "Wróć do paszportu · " + passports[id].done.length + "/30" : "Rozpocznij podróż", "subtle"));
    list.append(card);
  }
  route.hidden = true;
  picker.hidden = false;
  if (focus) byId("picker-title").focus();
}

function selectCountry(id) {
  countryId = id;
  preview = false;
  if (!passports[id]) {
    passports[id] = {started: Date.now(), done: []};
    save();
  }
  day = unlocked(id);
  const c = countries[id];
  picker.hidden = true;
  route.hidden = false;
  byId("route-label").textContent = c.flag + " " + c.name;
  byId("route-title").textContent = c.person + " · " + c.city;
  byId("role").textContent = c.role + ". „" + c.intro + "”";
  renderFood(c, Object.keys(countries).indexOf(id));
  byId("source-list").replaceChildren(...c.sources.map(([label, url]) => {
    const entry = node("li");
    const anchor = node("a", label);
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    entry.append(anchor);
    return entry;
  }));
  byId("sources").open = false;
  render();
  byId("route-title").focus();
}

function renderFood(country, index) {
  const figure = node("figure");
  const img = node("img");
  img.src = "dan-" + index + ".jpg";
  img.alt = country.dish;
  img.width = 441;
  img.height = 441;
  img.loading = "lazy";
  figure.append(img, node("figcaption", country.dish + " · ilustracja wygenerowana"));
  const text = node("div");
  const menu = node("dl");
  ["Śniadanie", "Obiad", "Kolacja"].forEach((label, i) => {
    menu.append(node("dt", label), node("dd", country.menu[i]));
  });
  text.append(node("h3", "Przykładowy jadłospis"), node("p", "Inspiracja na jeden dzień z bohaterem."), menu);
  const content = node("div", "", "food-content");
  content.append(figure, text);
  byId("food").replaceChildren(content);
  byId("food").parentElement.open = false;
}

function renderProgress() {
  const count = passports[countryId].done.length;
  byId("progress").value = count;
  byId("progress-text").textContent = count === 30 ? "Paszport ukończony · 30/30" : "Ukończone misje · " + count + "/30";
}

function renderCalendar() {
  const count = unlocked(countryId);
  const passport = passports[countryId];
  byId("unlock-note").textContent = count === 30
    ? "Wszystkie misje są odblokowane."
    : "Następna misja: " + new Intl.DateTimeFormat("pl-PL", {dateStyle:"medium", timeStyle:"short"}).format(passport.started + count * dayLength);
  calendar.replaceChildren();
  for (let n = 1; n <= 30; n++) {
    const done = passport.done.includes(n);
    const el = button(String(n), "day", () => goToDay(n));
    el.disabled = !preview && n > count;
    el.dataset.done = done;
    el.setAttribute("aria-pressed", String(n === day));
    el.setAttribute("aria-label", "Dzień " + n + (done ? ", ukończony" : el.disabled ? ", zablokowany" : ""));
    calendar.append(el);
  }
}

function goToDay(n) {
  day = n;
  renderCalendar();
  renderMission();
  byId("mission-title").focus();
}

function options(values, shift) {
  return values.map((_, i) => values[(i + shift) % values.length]);
}

function question(id, prompt, answers) {
  const set = node("fieldset");
  set.append(node("legend", prompt));
  answers.forEach(answer => {
    const label = node("label");
    const input = node("input");
    input.type = "radio";
    input.name = id;
    input.value = answer;
    input.required = true;
    label.append(input, document.createTextNode(answer));
    set.append(label);
  });
  return set;
}

function speechButton(country, words, feedback) {
  const spoken = words.replace(/[.…!?]+$/u, "");
  return button("Odsłuchaj zwrot", "outline lesson-audio", () => {
    const voices = speechSynthesis.getVoices();
    const prefix = country.lang.split("-")[0];
    const voice = voices.find(item => item.lang === country.lang) || voices.find(item => item.lang.split(/[-_]/)[0] === prefix);
    if (!voice) {
      feedback.textContent = "Na tym urządzeniu nie ma dostępnego głosu dla tego języka.";
      return;
    }
    feedback.textContent = "";
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spoken);
    utterance.lang = country.lang;
    utterance.voice = voice;
    utterance.rate = 0.84;
    utterance.onerror = () => { feedback.textContent = "Nie udało się odtworzyć zwrotu."; };
    speechSynthesis.speak(utterance);
  });
}

function renderMission() {
  const c = countries[countryId];
  const index = (day - 1) % 15;
  const review = day > 15;
  const f = c.facts[index];
  const [translation, scene, wrong1, wrong2] = practice[index];
  const words = c.words[index];
  const title = node("h3", review ? phases[1][index] : f.title);
  title.id = "mission-title";
  title.tabIndex = -1;
  const grid = node("div", "", "mission-grid");
  const content = node("div");
  const factPanel = node("section", "", "mission-panel");
  factPanel.append(node("h4", review ? "Powtórka · " + f.title : "Ciekawostka · " + phases[0][index]), node("p", f.detail));
  const language = node("section", "", "mission-panel");
  const phrase = node("p", words, "phrase");
  phrase.lang = c.lang;
  const audioFeedback = node("p", "", "subtle");
  audioFeedback.setAttribute("role", "status");
  language.append(node("h4", "Język w praktyce"), node("p", review ? actions[index] : scene), phrase, node("p", translation));
  if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
    language.append(speechButton(c, words, audioFeedback), audioFeedback);
  }
  content.append(factPanel, language);

  const quiz = node("form", "", "quiz");
  quiz.append(node("h4", review ? "Sprawdź, co pamiętasz" : "Quiz dnia"));
  const languagePrompt = review && countryId !== "pl" ? 'Jak powiesz „' + translation + '”?' : 'Co oznacza zwrot „' + words + '”?';
  const languageAnswers = review && countryId !== "pl"
    ? [words, c.words[(index + 5) % 15], c.words[(index + 8) % 15]]
    : [translation, wrong1, wrong2];
  const cultureQuestion = question("culture", f.question, options(f.answers, (day + Object.keys(countries).indexOf(countryId)) % 3));
  const languageQuestion = question("language", languagePrompt, options(languageAnswers, (day + 1) % 3));
  quiz.append(...(review ? [languageQuestion, cultureQuestion] : [cultureQuestion, languageQuestion]));
  const submit = node("button", "Sprawdź odpowiedzi", "button");
  submit.type = "submit";
  const feedback = node("p", "", "feedback");
  feedback.setAttribute("role", "status");
  if (passports[countryId].done.includes(day) && !preview) feedback.textContent = "Ta misja jest już ukończona. Możesz do niej wrócić i poćwiczyć.";
  quiz.append(submit, feedback);
  quiz.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(quiz);
    const correctCulture = data.get("culture") === f.answers[0];
    const correctLanguage = data.get("language") === languageAnswers[0];
    if (!correctCulture || !correctLanguage) {
      feedback.textContent = correctCulture ? "Kultura: dobrze. Wróć do zwrotu i spróbuj ponownie." :
        correctLanguage ? "Język: dobrze. Zajrzyj do ciekawostki i spróbuj ponownie." :
        "Wróć do ciekawostki i zwrotu, a potem spróbuj ponownie.";
      return;
    }
    if (preview) {
      feedback.textContent = "Obie odpowiedzi są poprawne. To próba w trybie prezentacji.";
      return;
    }
    const done = passports[countryId].done;
    if (!done.includes(day)) {
      done.push(day);
      save();
      renderProgress();
      renderCalendar();
    }
    feedback.textContent = done.length === 30 ? "Obie odpowiedzi poprawne. Twój paszport jest ukończony!" : "Obie odpowiedzi poprawne. Misja ukończona.";
  });
  grid.append(content, quiz);
  const label = node("p", "Dzień " + day + " / 30" + (review ? " · Praktyka" : ""), "eyebrow");
  mission.replaceChildren(label, title, grid);
  if (day < (preview ? 30 : unlocked(countryId))) {
    mission.append(button("Następna misja", "outline lesson-next", () => goToDay(day + 1)));
  }
}

function render() {
  previewToggle.textContent = preview ? "Wyłącz tryb prezentacji" : "Włącz tryb prezentacji";
  previewToggle.setAttribute("aria-pressed", String(preview));
  byId("preview-note").hidden = !preview;
  renderProgress();
  renderCalendar();
  renderMission();
}

byId("back").addEventListener("click", () => {
  countryId = null;
  showPicker(true);
});

previewToggle.addEventListener("click", () => {
  preview = !preview;
  if (!preview) day = Math.min(day, unlocked(countryId));
  render();
});

let lastUnlocked = 0;
setInterval(() => {
  if (!countryId) return;
  const available = unlocked(countryId);
  if (available === lastUnlocked) return;
  lastUnlocked = available;
  renderCalendar();
  if (day < available && !mission.querySelector(".lesson-next")) {
    mission.append(button("Następna misja", "outline lesson-next", () => goToDay(day + 1)));
  }
}, 30000);

showPicker();
