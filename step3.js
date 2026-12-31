// Защита от прямого перехода по ссылке без прохождения этапа 2
if (sessionStorage.getItem("step2_passed") !== "true") {
  window.location.href = "index.html";
}

// Загружаем и выводим все предыдущие ответы в одну строку без пробелов и запятых
const savedLetters = JSON.parse(sessionStorage.getItem("quest_letters") || "[]");
const collectedEl = document.getElementById("collected-letters");
if (collectedEl) {
  collectedEl.textContent = savedLetters.join("");
}

const NEXT_PAGE = "step4.html";
const SECRET_ANSWER = "е";

function normalizeAnswer(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ");
}

const form = document.getElementById("password-form");
const input = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");
const card = document.querySelector(".riddle-card");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const userAnswer = normalizeAnswer(input.value);
  const expectedAnswer = normalizeAnswer(SECRET_ANSWER);

  if (expectedAnswer && userAnswer === expectedAnswer) {
    errorMsg.style.color = "#4ade80";
    errorMsg.textContent = "Верно! Открываем следующую страницу...";

    const updatedLetters = [...savedLetters.slice(0, 2), SECRET_ANSWER];
    sessionStorage.setItem("step3_passed", "true");
    sessionStorage.setItem("quest_letters", JSON.stringify(updatedLetters));

    setTimeout(() => {
      window.location.href = NEXT_PAGE;
    }, 700);
  } else {
    errorMsg.style.color = "#f87171";
    errorMsg.textContent = "Неверный пароль. Попробуй ещё раз!";
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  }
});