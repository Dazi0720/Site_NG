// Защита от прямого перехода без прохождения этапа 7
if (sessionStorage.getItem("step7_passed") !== "true") {
  window.location.href = "index.html";
}

// Загружаем сохранённые буквы в одну строку без пробелов и запятых
const savedLetters = JSON.parse(sessionStorage.getItem("quest_letters") || "[]");
const collectedKey = savedLetters.join("");

const NEXT_PAGE = "final.html";
const SECRET_ANSWER = "Вредина";

function normalizeAnswer(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ");
}

const form = document.getElementById("password-form");
const input = document.getElementById("password-input");
const ghostWrap = document.querySelector(".input-ghost-wrap");
const ghostHint = document.getElementById("ghost-hint");
const errorMsg = document.getElementById("error-msg");
const card = document.querySelector(".riddle-card");

function syncGhostHint() {
  if (!ghostWrap || !ghostHint) return;
  const hasText = input.value.length > 0;
  const hintText = collectedKey || "";

  ghostHint.textContent = hintText;
  ghostWrap.classList.toggle("has-ghost", !hasText && hintText.length > 0);
}

syncGhostHint();
input.addEventListener("input", syncGhostHint);
input.addEventListener("focus", syncGhostHint);
input.addEventListener("blur", syncGhostHint);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const userAnswer = normalizeAnswer(input.value);
  const expectedAnswer = normalizeAnswer(SECRET_ANSWER);

  if (expectedAnswer && userAnswer === expectedAnswer) {
    errorMsg.style.color = "#4ade80";
    errorMsg.textContent = "Доступ открыт! Переходим к сюрпризу...";

    sessionStorage.setItem("step8_passed", "true");

    setTimeout(() => {
      window.location.href = NEXT_PAGE;
    }, 800);
  } else {
    errorMsg.style.color = "#f87171";
    errorMsg.textContent = "Неверный пароль. Попробуй ещё раз!";
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  }
});