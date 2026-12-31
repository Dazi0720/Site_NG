const HINT_PUZZLES = {
  1: {
    puzzle: "Сколько будет (12 × 2) − 19?",
    answers: ["5", "пять"],
    hint: "Просто приглядись",
    image: "photo_6_2026-12-31_15-12-23.jpg",
    imageCaption: "Подсказка к загадке №1"
  },
  2: {
    puzzle: "Расшифруй анаграмму: ОМРЕ",
    answers: ["море"],
    hint: "Я не просто так их отделил",
    image: "photo_5_2026-12-31_15-12-23.jpg",
    imageCaption: "Подсказка к загадке №2"
  },
  3: {
    puzzle: "Продолжи ряд: 2, 6, 12, 20, ?",
    answers: ["30", "тридцать"],
    hint: "Нужно посмотреть по внимательней",
    image: "photo_3_2026-12-31_15-12-23.jpg",
    imageCaption: "Подсказка к загадке №3"
  },
  4: {
    puzzle: "Какой месяц идёт после ноября?",
    answers: ["декабрь"],
    hint: "Я заметил твоё сердце в первый же день просто ждал",
    image: "photo_4_2026-12-31_15-12-23.jpg",
    imageCaption: "Подсказка к загадке №4"
  },
  5: {
    puzzle: "Сколько углов у куба?",
    answers: ["8", "восемь"],
    hint: "Сдесь так хорошо видно улицу",
    image: "photo_2_2026-12-31_15-12-23.jpg",
    imageCaption: "Подсказка к загадке №5"
  },
  6: {
    puzzle: "Сколько букв в слове «зима»?",
    answers: ["4", "четыре"],
    hint: "Я часто забываю опустить стульчак",
    image: "photo_1_2026-12-31_15-12-23.jpg",
    imageCaption: "Подсказка к загадке №6"
  },
  7: {
    puzzle: "100 − 37 = ?",
    answers: ["63", "шестьдесят три"],
    hint: "Чудовище просто не поело",
    video: "video_2026-12-31_15-12-32.mp4",
    videoCaption: "Подсказка к загадке №7"
  },
  8: {
    puzzle: "Сколько всего загадок ты уже прошёл до этой?",
    answers: ["7", "семь"],
    hint: "Присмотрись"
    // На последнем этапе фото намеренно не добавляется
  }
};

function normalizePuzzleAnswer(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ");
}

function ensureHintLightbox() {
  let lightbox = document.getElementById("hint-lightbox");
  if (lightbox) return lightbox;

  lightbox = document.createElement("div");
  lightbox.id = "hint-lightbox";
  lightbox.className = "hint-lightbox hidden";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.innerHTML = `
    <div class="hint-lightbox-card">
      <button type="button" class="hint-lightbox-close" aria-label="Закрыть">&times;</button>
      <img class="hint-lightbox-img" alt="" />
      <p class="hint-lightbox-caption"></p>
    </div>
  `;

  const closeBtn = lightbox.querySelector(".hint-lightbox-close");
  const closeLightbox = () => lightbox.classList.add("hidden");

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });

  document.body.appendChild(lightbox);
  return lightbox;
}

function openHintLightbox(src, caption) {
  const lightbox = ensureHintLightbox();
  const img = lightbox.querySelector(".hint-lightbox-img");
  const captionEl = lightbox.querySelector(".hint-lightbox-caption");

  img.src = src;
  img.alt = caption || "Фото-подсказка";
  captionEl.textContent = caption || "";
  lightbox.classList.remove("hidden");
}

document.querySelectorAll(".hint-puzzle").forEach((block) => {
  const step = Number(block.dataset.step);
  const config = HINT_PUZZLES[step];
  if (!config) return;

  const storageKey = `hint_unlocked_step_${step}`;
  const toggleBtn = block.querySelector(".hint-toggle-btn");
  const panel = block.querySelector(".hint-puzzle-panel");
  const questionEl = block.querySelector(".hint-puzzle-question");
  const inputEl = block.querySelector(".hint-puzzle-input");
  const checkBtn = block.querySelector(".hint-check-btn");
  const errorEl = block.querySelector(".hint-puzzle-error");
  const revealedBox = block.querySelector(".hint-revealed");
  const revealedText = block.querySelector(".hint-revealed-text");

  questionEl.textContent = config.puzzle;
  revealedText.textContent = config.hint;

  // Фото-подсказка только для всех этапов кроме последнего (8)
  if (step !== 8 && config.image && !revealedBox.querySelector(".hint-photo-wrap")) {
    const photoWrap = document.createElement("div");
    photoWrap.className = "hint-photo-wrap";

    const photoBtn = document.createElement("button");
    photoBtn.type = "button";
    photoBtn.className = "hint-photo-btn";

    const thumb = document.createElement("img");
    thumb.className = "hint-photo-thumb";
    thumb.src = config.image;
    thumb.alt = config.imageCaption || "Фото-подсказка";

    const label = document.createElement("span");
    label.textContent = "Открыть фото в полный размер";

    photoBtn.append(thumb, label);
    photoBtn.addEventListener("click", () => {
      openHintLightbox(config.image, config.imageCaption);
    });

    photoWrap.appendChild(photoBtn);
    revealedBox.appendChild(photoWrap);
  }

  function unlockHint() {
    sessionStorage.setItem(storageKey, "true");
    panel.classList.add("hidden");
    toggleBtn.classList.add("hidden");
    revealedBox.classList.remove("hidden");
  }

  if (sessionStorage.getItem(storageKey) === "true") {
    unlockHint();
    return;
  }

  toggleBtn.addEventListener("click", () => {
    panel.classList.toggle("hidden");
    if (!panel.classList.contains("hidden")) {
      inputEl.focus();
    }
  });

  function verifyPuzzle() {
    const normalizedInput = normalizePuzzleAnswer(inputEl.value);
    const isCorrect = config.answers.some(
      (ans) => normalizePuzzleAnswer(ans) === normalizedInput
    );

    if (isCorrect) {
      errorEl.textContent = "";
      unlockHint();
    } else {
      errorEl.textContent = "Пока неверно, попробуй ещё раз.";
      inputEl.classList.remove("shake");
      void inputEl.offsetWidth;
      inputEl.classList.add("shake");
    }
  }

  checkBtn.addEventListener("click", verifyPuzzle);
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      verifyPuzzle();
    }
  });
});