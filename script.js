const savedData = JSON.parse(localStorage.getItem("sparkEnglishMini")) || {
  xp: 0,
  streak: 1,
  lastVisit: new Date().toDateString(),
  learnedSentences: [],
  deletedSentences: [],
  customSentences: []
};

if (!savedData.streak) savedData.streak = 1;
if (!savedData.lastVisit) savedData.lastVisit = new Date().toDateString();

const allSentences = [...SENTENCES_DATA, ...savedData.customSentences];

let currentIndex = 0;
let chosenWords = [];
let bankWords = [];

function saveAll() {
  localStorage.setItem("sparkEnglishMini", JSON.stringify(savedData));
  updateStats();
}

function updateStreak() {
  const today = new Date().toDateString();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = yesterdayDate.toDateString();

  if (savedData.lastVisit === today) return;

  if (savedData.lastVisit === yesterday) {
    savedData.streak += 1;
  } else {
    savedData.streak = 1;
  }

  savedData.lastVisit = today;
  saveAll();
}

function updateStats() {
  document.getElementById("level-num").textContent = Math.floor(savedData.xp / 100) + 1;
  document.getElementById("xp-num").textContent = `${savedData.xp} XP`;
  document.getElementById("xp-fill").style.width = `${savedData.xp % 100}%`;
  document.getElementById("streak-count").textContent = savedData.streak;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function speakText(text) {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 0.92;
  window.speechSynthesis.speak(speech);
}

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/['’]/g, "'")
    .replace(/\bi'm\b/g, "i am")
    .replace(/\bit's\b/g, "it is")
    .replace(/\bdon't\b/g, "do not")
    .replace(/\bdoesn't\b/g, "does not")
    .replace(/\bdidn't\b/g, "did not")
    .replace(/\bcan't\b/g, "cannot")
    .replace(/\bwon't\b/g, "will not")
    .replace(/\bi'd\b/g, "i would")
    .replace(/\bwe'll\b/g, "we will")
    .replace(/\bi've\b/g, "i have")
    .replace(/[.,!?"']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getAvailableSentences() {
  return allSentences.filter(item =>
    !savedData.learnedSentences.includes(item.ru) &&
    !savedData.deletedSentences.includes(item.ru)
  );
}

function renderSentence() {
  const available = getAvailableSentences();

  if (available.length === 0) {
    document.getElementById("sent-ru").textContent = "🎉 Все фразы выучены! Загляни в Архив или загрузи новую из сети.";
    document.getElementById("sent-progress").textContent = "Готово!";
    document.getElementById("sent-dropzone").innerHTML = "";
    document.getElementById("sent-wordbank").innerHTML = "";
    return;
  }

  if (currentIndex >= available.length) currentIndex = 0;
  const task = available[currentIndex];

  document.getElementById("sent-progress").textContent = `Осталось заданий: ${available.length}`;
  document.getElementById("sent-ru").textContent = task.ru;
  document.getElementById("sent-feedback").innerHTML = "";

  chosenWords = [];
  bankWords = [...task.words]
    .sort(() => Math.random() - 0.5)
    .map((word, idx) => ({ id: idx, text: word }));

  renderChips();
}

function renderChips() {
  const dropzone = document.getElementById("sent-dropzone");
  const wordbank = document.getElementById("sent-wordbank");

  dropzone.innerHTML = chosenWords.length
    ? chosenWords.map(c => `<span class="word-chip" onclick="removeChip(${c.id})">${c.text}</span>`).join("")
    : `<span style="color:var(--muted); font-size:0.9rem;">Кликай по словам снизу, чтобы собрать фразу...</span>`;

  wordbank.innerHTML = bankWords
    .map(c => `<span class="word-chip" onclick="pickChip(${c.id})">${c.text}</span>`)
    .join("");
}

function pickChip(id) {
  const idx = bankWords.findIndex(c => c.id === id);
  if (idx === -1) return;
  const [chip] = bankWords.splice(idx, 1);
  chosenWords.push(chip);
  speakText(chip.text);
  renderChips();
}

function removeChip(id) {
  const idx = chosenWords.findIndex(c => c.id === id);
  if (idx === -1) return;
  const [chip] = chosenWords.splice(idx, 1);
  bankWords.push(chip);
  renderChips();
}

function checkSentence() {
  const available = getAvailableSentences();
  if (available.length === 0) return;

  const task = available[currentIndex];
  const userSentence = chosenWords.map(c => c.text).join(" ");
  const feedback = document.getElementById("sent-feedback");

  if (!userSentence) {
    feedback.innerHTML = `<div class="feedback-box feedback-guide">✨ Сначала нажми на кубики слов, чтобы собрать фразу!</div>`;
    return;
  }

  const cleanUser = normalize(userSentence);
  const validAnswers = task.accepted.map(normalize);

  if (validAnswers.includes(cleanUser)) {
    speakText(task.accepted[0]);
    savedData.xp += 15;
    if (!savedData.learnedSentences.includes(task.ru)) {
      savedData.learnedSentences.push(task.ru);
    }
    saveAll();
    showToast("🌟 Верно! +15 XP");

    feedback.innerHTML = `
      <div class="feedback-box feedback-success">
        🎉 <b>Отлично! Фраза собрана правильно:</b> "${task.accepted[0]}."<br>
        <small>Задание добавлено в Архив. Нажми «Следующее задание».</small>
      </div>`;
    return;
  }

  const targetWords = validAnswers[0].split(" ");
  const userWords = cleanUser.split(" ");

  const coloredWords = userWords.map((word, i) => {
    if (targetWords[i] === word) return `<span class="diff-word-ok">${word}</span>`;
    return `<span class="diff-word-fix">${word}</span>`;
  }).join(" ");

  feedback.innerHTML = `
    <div class="feedback-box feedback-guide">
      🌱 <b>Почти получилось! Проверь порядок или лишние слова:</b><br>
      <div style="margin-top:8px; font-size:1.05rem;">${coloredWords}</div>
    </div>`;
}

function giveHint() {
  const available = getAvailableSentences();
  if (available.length === 0) return;
  const words = available[currentIndex].accepted[0].split(" ");
  const half = Math.ceil(words.length / 2);

  document.getElementById("sent-feedback").innerHTML = `
    <div class="feedback-box feedback-guide">
      💡 <b>Начало фразы:</b> "${words.slice(0, half).join(" ")} ..."
    </div>`;
}

function speakAnswer() {
  const available = getAvailableSentences();
  if (available.length > 0) speakText(available[currentIndex].accepted[0]);
}

function nextSentence() {
  const available = getAvailableSentences();
  if (available.length > 0) currentIndex++;
  renderSentence();
}

function toggleArchive() {
  const box = document.getElementById("sent-archive-view");
  const isHidden = box.style.display === "none";
  box.style.display = isHidden ? "block" : "none";
  if (isHidden) renderArchive();
}

function renderArchive() {
  const box = document.getElementById("sent-archive-view");
  const list = savedData.learnedSentences;

  if (list.length === 0) {
    box.innerHTML = `<div class="feedback-box feedback-guide">Архив пока пуст.</div>`;
    return;
  }

  box.innerHTML = `
    <h3 style="margin-bottom:12px;">📁 Выученные фразы (${list.length})</h3>
    <div style="display:flex; flex-direction:column; gap:10px;">
      ${list.map((ru, i) => {
        const task = allSentences.find(s => s.ru === ru);
        const en = task ? task.accepted[0] : "";
        return `
          <div style="background:#f0fdf4; padding:12px; border-radius:12px; border:1px solid #bbf7d0; display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <div><b>${ru}</b><br><i style="color:#065f46;">"${en}"</i></div>
            <button class="btn btn-outline" style="padding:6px 10px;" onclick="deleteFromArchive(${i})">🗑</button>
          </div>`;
      }).join("")}
    </div>
    <button class="btn btn-outline" style="margin-top:14px; width:100%;" onclick="clearArchive()">Очистить весь архив</button>
  `;
}

function deleteFromArchive(index) {
  const ru = savedData.learnedSentences.splice(index, 1)[0];
  if (ru && !savedData.deletedSentences.includes(ru)) savedData.deletedSentences.push(ru);
  saveAll();
  renderArchive();
  renderSentence();
}

function clearArchive() {
  if (!confirm("Очистить архив навсегда?")) return;
  savedData.deletedSentences.push(...savedData.learnedSentences);
  savedData.learnedSentences = [];
  saveAll();
  renderArchive();
  renderSentence();
}

async function loadOnlineSentence() {
  document.getElementById("sent-ru").textContent = "⏳ Загружаем новую фразу...";

  try {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    const enText = (data?.slip?.advice || "Practice makes progress").replace(/[.!?]+$/, "").trim();

    const trRes = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(enText)}&langpair=en|ru`);
    const trData = await trRes.json();
    const ruText = trData?.responseData?.translatedText || `Переведи: "${enText}"`;

    const newTask = {
      ru: ruText,
      words: enText.split(/\s+/).map(w => w.replace(/^[,;:"]+|[,;:"]+$/g, "")),
      accepted: [enText]
    };

    allSentences.push(newTask);
    savedData.customSentences.push(newTask);
    saveAll();

    const available = getAvailableSentences();
    currentIndex = available.length - 1;
    renderSentence();
    showToast("🌐 Фраза сохранена в базу!");
  } catch (err) {
    showToast("Ошибка сети, попробуй ещё раз");
    renderSentence();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  updateStreak();
  updateStats();
  renderSentence();
});
