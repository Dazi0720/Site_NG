const NEXT_PAGE = "step2.html";
const SECRET_ANSWER = "В";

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

    // Сохраняем прогресс и первую букву
    sessionStorage.setItem("step1_passed", "true");
    sessionStorage.setItem("quest_letters", JSON.stringify([SECRET_ANSWER]));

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
  if (sessionStorage.getItem("intro_seen") !== "true") {
  window.location.href = "index.html";
}
});