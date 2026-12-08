/* =========================================================================
   БЛОК 1. СОХРАНЕНИЕ ПРОГРЕССА, БАЗА ФРАЗ И ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   ========================================================================= */

// Пытаемся достать сохранённые данные из браузера (localStorage) по ключу "sparkEnglishMini".
// JSON.parse превращает текст из хранилища обратно в объект; если там ещё пусто — берём объект по умолчанию.
const savedData = JSON.parse(localStorage.getItem("sparkEnglishMini")) || {
  xp: 0, 
  streak: 1,
  lastVisit: new Date().toDateString(),
  learnedSentences: [],
  deletedSentences: [],
  customSentences: []
};

// Страховка на случай, если в старых сохранениях не было поля streak — ставим 1
if (!savedData.streak) savedData.streak = 1;
// Страховка на случай, если не было даты последнего визита — записываем сегодняшнюю
if (!savedData.lastVisit) savedData.lastVisit = new Date().toDateString();

const allSentences = [...SENTENCES_DATA, ...savedData.customSentences];

let currentIndex = 0; 
let chosenWords = [];
let bankWords = [];

// Сохраняет актуальный объект savedData в localStorage и обновляет цифры в шапке
function saveAll() {
  localStorage.setItem("sparkEnglishMini", JSON.stringify(savedData));
  updateStats(); // Перерисовываем уровень, XP и серию дней
}

// Проверяет, когда пользователь заходил в прошлый раз, и обновляет счётчик дней подряд (streak)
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
  toast.classList.add("show"); // Добавляем класс, делающий уведомление видимым
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2500); // Через 2.5 сек скрываем уведомление
}

function speakText(text) {
  if (!("speechSynthesis" in window) || !text) return; // Выходим, если браузер не поддерживает озвучку или текст пустой
  window.speechSynthesis.cancel(); // Останавливаем предыдущую озвучку, чтобы фразы не накладывались
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 0.92;
  window.speechSynthesis.speak(speech); // Запускаем произнесение
}

// Приводит строку к единому виду для честной проверки ответа пользователя
function normalize(text) {
  return text
    .toLowerCase() // Переводим всё в нижний регистр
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
    .trim(); // Убираем пробелы по краям строки
}


/* =========================================================================
   БЛОК 2. РАБОТА ТРЕНАЖЁРА (КУБИКИ СЛОВ И ПРОВЕРКА ОТВЕТА)
   ========================================================================= */

// Возвращает массив фраз, которые ещё не выучены И не удалены навсегда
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

  if (currentIndex >= available.length) currentIndex = 0; // Если индекс вышел за пределы массива — возвращаемся в начало
  const task = available[currentIndex];

  document.getElementById("sent-progress").textContent = `Осталось заданий: ${available.length}`;
  document.getElementById("sent-ru").textContent = task.ru;
  document.getElementById("sent-feedback").innerHTML = ""; // Очищаем прошлую подсказку или результат проверки

  chosenWords = []; // Очищаем выбранные слова
  bankWords = [...task.words]
    .sort(() => Math.random() - 0.5) // Перемешиваем слова в случайном порядке
    .map((word, idx) => ({ id: idx, text: word })); // Превращаем каждое слово в объект с уникальным id

  renderChips(); // Рисуем кубики на экране
}

function renderChips() {
  const dropzone = document.getElementById("sent-dropzone");
  const wordbank = document.getElementById("sent-wordbank");
  dropzone.innerHTML = chosenWords.length
    ? chosenWords.map(c => `<span class="word-chip" onclick="removeChip(${c.id})">${c.text}</span>`).join("") // Кубики выбранных слов
    : `<span style="color:var(--muted); font-size:0.9rem;">Кликай по словам снизу, чтобы собрать фразу...</span>`; // Подсказка, если пусто

  wordbank.innerHTML = bankWords
    .map(c => `<span class="word-chip" onclick="pickChip(${c.id})">${c.text}</span>`) // Кубики слов в банке
    .join("");
}

function pickChip(id) {
  const idx = bankWords.findIndex(c => c.id === id); // Ищем индекс кубика в банке слов
  if (idx === -1) return; // Если не нашли — выходим
  const [chip] = bankWords.splice(idx, 1); // Вырезаем кубик из банка слов
  chosenWords.push(chip);
  speakText(chip.text);
  renderChips(); // Перерисовываем обе зоны
}

function removeChip(id) {
  const idx = chosenWords.findIndex(c => c.id === id); // Ищем индекс кубика в выбранных словах
  if (idx === -1) return; // Если не нашли — выходим
  const [chip] = chosenWords.splice(idx, 1); // Убираем кубик из выбранных слов
  bankWords.push(chip);
  renderChips();
}

function checkSentence() {
  const available = getAvailableSentences();
  if (available.length === 0) return;

  const task = available[currentIndex];
  const userSentence = chosenWords.map(c => c.text).join(" "); // Склеиваем выбранные слова через пробел
  const feedback = document.getElementById("sent-feedback"); // Блок для вывода сообщения о проверке

  if (!userSentence) {
    feedback.innerHTML = `<div class="feedback-box feedback-guide">✨ Сначала нажми на кубики слов, чтобы собрать фразу!</div>`;
    return;
  }

  const cleanUser = normalize(userSentence);
  const validAnswers = task.accepted.map(normalize); // Нормализуем все допустимые варианты ответа

  // Если ответ совпал хотя бы с одним правильным вариантом
  if (validAnswers.includes(cleanUser)) {
    speakText(task.accepted[0]); // Озвучиваем эталонную английскую фразу
    savedData.xp += 15;
    if (!savedData.learnedSentences.includes(task.ru)) {
      savedData.learnedSentences.push(task.ru);
    }
    saveAll();
    showToast("🌟 Верно! +15 XP");

    // Выводим зелёный блок с поздравлением
    feedback.innerHTML = `
      <div class="feedback-box feedback-success">
        🎉 <b>Отлично! Фраза собрана правильно:</b> "${task.accepted[0]}."<br>
        <small>Задание добавлено в Архив. Нажми «Следующее задание».</small>
      </div>`;
    return;
  }

  // Если ответ неверный — подсвечиваем каждое слово по позиции относительно первого эталонного варианта
  const targetWords = validAnswers[0].split(" "); // Массив слов правильного ответа
  const userWords = cleanUser.split(" "); // Массив слов ответа пользователя

  const coloredWords = userWords.map((word, i) => {
    if (targetWords[i] === word) return `<span class="diff-word-ok">${word}</span>`; // Слово на своём месте — зелёное
    return `<span class="diff-word-fix">${word}</span>`; // Слово не совпало — красное
  }).join(" ");

  // Выводим подсказку с подсветкой слов
  feedback.innerHTML = `
    <div class="feedback-box feedback-guide">
      🌱 <b>Почти получилось! Проверь порядок или лишние слова:</b><br>
      <div style="margin-top:8px; font-size:1.05rem;">${coloredWords}</div>
    </div>`;
}

// Показывает первую половину правильной фразы в качестве подсказки
function giveHint() {
  const available = getAvailableSentences(); // Берём доступные задания
  if (available.length === 0) return; // Если заданий нет — выходим
  const words = available[currentIndex].accepted[0].split(" "); // Разбиваем эталонную фразу на слова
  const half = Math.ceil(words.length / 2); // Вычисляем количество слов для первой половины

  document.getElementById("sent-feedback").innerHTML = `
    <div class="feedback-box feedback-guide">
      💡 <b>Начало фразы:</b> "${words.slice(0, half).join(" ")} ..."
    </div>`;
}

// Озвучивает правильный ответ текущего задания по нажатию на «Послушать»
function speakAnswer() {
  const available = getAvailableSentences(); // Берём доступные задания
  if (available.length > 0) speakText(available[currentIndex].accepted[0]); // Озвучиваем первый вариант перевода
}

// Переключает на следующее задание
function nextSentence() {
  const available = getAvailableSentences(); // Берём доступные задания
  if (available.length > 0) currentIndex++; // Увеличиваем индекс текущего задания
  renderSentence(); // Перерисовываем тренажёр с новым заданием
}


/* =========================================================================
   БЛОК 3. АРХИВ ВЫУЧЕННЫХ ФРАЗ
   ========================================================================= */

// Открывает или скрывает блок архива выученных фраз
function toggleArchive() {
  const box = document.getElementById("sent-archive-view"); // Находим контейнер архива
  const isHidden = box.style.display === "none"; // Проверяем, скрыт ли он сейчас
  box.style.display = isHidden ? "block" : "none"; // Переключаем видимость
  if (isHidden) renderArchive(); // Если открыли — обновляем содержимое списка
}

// Отрисовывает список всех выученных фраз с кнопкой удаления каждой
function renderArchive() {
  const box = document.getElementById("sent-archive-view"); // Контейнер архива
  const list = savedData.learnedSentences; // Массив выученных русских фраз

  if (list.length === 0) {
    box.innerHTML = `<div class="feedback-box feedback-guide">Архив пока пуст.</div>`; // Сообщение, если пусто
    return;
  }

  box.innerHTML = `
    <h3 style="margin-bottom:12px;">📁 Выученные фразы (${list.length})</h3>
    <div style="display:flex; flex-direction:column; gap:10px;">
      ${list.map((ru, i) => {
        const task = allSentences.find(s => s.ru === ru); // Находим исходную карточку фразы по русскому тексту
        const en = task ? task.accepted[0] : ""; // Берём английский перевод, если карточка найдена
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

// Удаляет одну фразу из архива и добавляет её в deletedSentences, чтобы она не вернулась в тренажёр
function deleteFromArchive(index) {
  const ru = savedData.learnedSentences.splice(index, 1)[0]; // Удаляем элемент по индексу и получаем его текст
  if (ru && !savedData.deletedSentences.includes(ru)) savedData.deletedSentences.push(ru); // Помечаем как удалённый навсегда
  saveAll(); // Сохраняем изменения
  renderArchive(); // Обновляем список в архиве
  renderSentence(); // Обновляем счётчик оставшихся заданий
}

// Очищает весь архив выученных фраз после подтверждения пользователя
function clearArchive() {
  if (!confirm("Очистить архив навсегда?")) return; // Если нажали «Отмена» — ничего не делаем
  savedData.deletedSentences.push(...savedData.learnedSentences); // Переносим все фразы из архива в удалённые
  savedData.learnedSentences = []; // Очищаем массив выученных фраз
  saveAll(); // Сохраняем изменения
  renderArchive(); // Перерисовываем архив (покажет, что он пуст)
  renderSentence(); // Перерисовываем тренажёр
}


/* =========================================================================
   БЛОК 4. ЗАГРУЗКА НОВОЙ ФРАЗЫ ИЗ СЕТИ И ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
   ========================================================================= */

// Асинхронно загружает случайную фразу из внешнего API, переводит на русский и добавляет в базу
async function loadOnlineSentence() {
  document.getElementById("sent-ru").textContent = "⏳ Загружаем новую фразу..."; // Показываем статус загрузки

  try {
    const res = await fetch("https://api.adviceslip.com/advice"); // Запрашиваем случайный совет/фразу на английском
    const data = await res.json(); // Парсим JSON-ответ от API
    const enText = (data?.slip?.advice || "Practice makes progress").replace(/[.!?]+$/, "").trim(); // Чистим знаки в конце

    const trRes = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(enText)}&langpair=en|ru`); // Отправляем фразу на перевод EN -> RU
    const trData = await trRes.json(); // Парсим ответ переводчика
    const ruText = trData?.responseData?.translatedText || `Переведи: "${enText}"`; // Берём перевод или запасной вариант

    // Формируем новое задание в том же формате, что и в sentences_data.js
    const newTask = {
      ru: ruText,
      words: enText.split(/\s+/).map(w => w.replace(/^[,;:"]+|[,;:"]+$/g, "")), // Разбиваем на слова и чистим пунктуацию по краям
      accepted: [enText]
    };

    allSentences.push(newTask); // Добавляем в общий список фраз на текущую сессию
    savedData.customSentences.push(newTask); // Сохраняем в пользовательские фразы
    saveAll(); // Записываем в localStorage

    const available = getAvailableSentences(); // Обновляем список доступных фраз
    currentIndex = available.length - 1; // Переключаемся на только что добавленную фразу
    renderSentence(); // Отрисовываем новое задание
    showToast("🌐 Фраза сохранена в базу!"); // Уведомляем пользователя об успехе
  } catch (err) {
    showToast("Ошибка сети, попробуй ещё раз"); // Сообщаем, если запрос не прошёл
    renderSentence(); // Возвращаем отображение текущего задания
  }
}

// Запускает инициализацию приложения сразу после загрузки структуры HTML-документа
window.addEventListener("DOMContentLoaded", () => {
  updateStreak(); // Проверяем и обновляем серию дней
  updateStats(); // Отображаем уровень, XP и дни
  renderSentence(); // Загружаем первое доступное задание
});
