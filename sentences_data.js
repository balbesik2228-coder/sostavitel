const SENTENCES_DATA = [
  // --- Present Simple ---
  {
    ru: "Я обычно пью кофе утром, но сегодня я пью чай.",
    topic: "Present Simple vs Continuous", tip: "Для «обычно» берем простое время (drink), для «сегодня» — длительное (am drinking).",
    accepted: ["I usually drink coffee in the morning but today I am drinking tea", "I usually have coffee in the morning but today I am having tea"],
    words: ["I", "usually", "drink", "coffee", "in", "the", "morning", "but", "today", "I'm", "drinking", "tea"]
  },
  {
    ru: "Она работает в больнице.",
    topic: "Present Simple", tip: "Факт/регулярное действие. She = глагол с окончанием -s.",
    accepted: ["She works in a hospital", "She works in a hospital near her house"],
    words: ["She", "works", "in", "a", "hospital", "is", "working"]
  },
  {
    ru: "Мы не любим рыбу.",
    topic: "Present Simple", tip: "Отрицание в Present Simple: do/does + not + глагол.",
    accepted: ["We don't like fish", "We do not like fish"],
    words: ["We", "don't", "like", "fish", "not", "likes"]
  },
  {
    ru: "Ты говоришь по-английски?",
    topic: "Present Simple", tip: "Вопрос в Present Simple: Do + I/you/we/they + глагол.",
    accepted: ["Do you speak English", "Do you speak English well"],
    words: ["Do", "you", "speak", "English", "Are", "speaking"]
  },
  // --- Present Continuous ---
  {
    ru: "Посмотри! Идет дождь.",
    topic: "Present Continuous", tip: "Действие происходит прямо сейчас (Look!).",
    accepted: ["Look it is raining", "Look it's raining"],
    words: ["Look", "it", "is", "raining", "rains", "rain"]
  },
  {
    ru: "Тише! Ребенок спит.",
    topic: "Present Continuous", tip: "Сейчас, в момент речи.",
    accepted: ["Be quiet the baby is sleeping", "Be quiet the baby is sleeping now"],
    words: ["Be", "quiet", "the", "baby", "is", "sleeping", "sleeps"]
  },
  // --- Past Simple ---
  {
    ru: "Я видел этот фильм три раза.",
    topic: "Past Simple", tip: "Действие завершено в прошлом. See -> saw (3 форма).",
    accepted: ["I saw this film three times", "I saw this movie three times", "I have seen this film three times"],
    words: ["I", "saw", "this", "film", "three", "times", "see", "seen"]
  },
  {
    ru: "Он сломал ногу прошлым летом.",
    topic: "Past Simple", tip: "Конкретное время в прошлом (last summer). Break -> broke.",
    accepted: ["He broke his leg last summer", "He broke his leg last year"],
    words: ["He", "broke", "his", "leg", "last", "summer", "breaks", "broken"]
  },
  {
    ru: "Вчера вечером мы решили посмотреть фильм дома.",
    topic: "Past Simple", tip: "Decided + to watch. Артикль an перед гласной.",
    accepted: ["Last night we decided to watch a film at home", "Yesterday evening we decided to watch a movie at home", "Last night we decided to watch an interesting film at home"],
    words: ["Last", "night", "we", "decided", "to", "watch", "a", "film", "at", "home"]
  },
  // --- Present Perfect ---
  {
    ru: "Я потерял свои ключи.",
    topic: "Present Perfect", tip: "Результат важен сейчас (не могу открыть дверь).",
    accepted: ["I have lost my keys", "I've lost my keys"],
    words: ["I", "have", "lost", "my", "keys", "lose", "losed"]
  },
  {
    ru: "Ты когда-нибудь был в Лондоне?",
    topic: "Present Perfect", tip: "Опыт в жизни. Have you ever been to...?",
    accepted: ["Have you ever been to London", "Have you ever visited London"],
    words: ["Have", "you", "ever", "been", "to", "London", "Did", "went"]
  },
  {
    ru: "Она еще не закончила отчет.",
    topic: "Present Perfect", tip: "Yet в отрицаниях. Have/has + not + 3 форма глагола.",
    accepted: ["She hasn't finished the report yet", "She has not finished the report yet"],
    words: ["She", "hasn't", "finished", "the", "report", "yet", "didn't"]
  },
  // --- Conditionals ---
  {
    ru: "Если завтра будет дождливо, мы останемся дома.",
    topic: "Conditionals (Type 1)", tip: "В части с If — Present Simple, в главной — will.",
    accepted: ["If it rains tomorrow we will stay at home", "If it is rainy tomorrow we will stay at home"],
    words: ["If", "it", "rains", "tomorrow", "we", "will", "stay", "at", "home"]
  },
  {
    ru: "Если бы у меня было больше времени, я бы выучил итальянский.",
    topic: "Conditionals (Type 2)", tip: "Нереальное настоящее. If + Past Simple, ... would + глагол.",
    accepted: ["If I had more time I would learn Italian", "I would learn Italian if I had more time"],
    words: ["If", "I", "had", "more", "time", "would", "learn", "Italian", "have"]
  },
  {
    ru: "На твоем месте я бы извинился.",
    topic: "Conditionals (Type 2)", tip: "Устойчивая фраза: If I were you, I would...",
    accepted: ["If I were you I would apologise", "If I were you I would apologize"],
    words: ["If", "I", "were", "you", "would", "apologise", "was", "will"]
  },
  // --- Modals ---
  {
    ru: "Тебе следует пойти к врачу.",
    topic: "Modal Verbs", tip: "Совет — should + глагол без to.",
    accepted: ["You should go to the doctor", "You should see a doctor"],
    words: ["You", "should", "go", "to", "the", "doctor", "must", "to"]
  },
  {
    ru: "Здесь нельзя курить.",
    topic: "Modal Verbs", tip: "Строгий запрет — mustn't.",
    accepted: ["You mustn't smoke here", "You must not smoke here"],
    words: ["You", "mustn't", "smoke", "here", "don't", "have"]
  },
  {
    ru: "Мне не нужно идти на работу завтра.",
    topic: "Modal Verbs", tip: "Отсутствие необходимости — don't have to.",
    accepted: ["I don't have to go to work tomorrow", "I do not have to go to work tomorrow"],
    words: ["I", "don't", "have", "to", "go", "to", "work", "tomorrow", "mustn't"]
  },
  // --- Фразовые глаголы ---
  {
    ru: "Не откладывай свою домашнюю работу.",
    topic: "Phrasal Verbs", tip: "Put off — откладывать.",
    accepted: ["Don't put off your homework", "Do not put off your homework"],
    words: ["Don't", "put", "off", "your", "homework", "turn"]
  },
  {
    ru: "У нас закончилось молоко.",
    topic: "Phrasal Verbs", tip: "Run out of — закончиться.",
    accepted: ["We have run out of milk", "We ran out of milk"],
    words: ["We", "have", "run", "out", "of", "milk", "give", "up"]
  },
  {
    ru: "Я хорошо лажу со своими коллегами.",
    topic: "Phrasal Verbs", tip: "Get on with — ладить с кем-то.",
    accepted: ["I get on well with my colleagues", "I get on with my colleagues"],
    words: ["I", "get", "on", "well", "with", "my", "colleagues", "up"]
  },
  // --- Past Continuous ---
  {
    ru: "Я готовил ужин, когда зазвонил телефон.",
    topic: "Past Continuous", tip: "Процесс (was cooking) прерван коротким действием (rang).",
    accepted: ["I was cooking dinner when the phone rang", "I was making dinner when the phone rang"],
    words: ["I", "was", "cooking", "dinner", "when", "the", "phone", "rang", "cooked"]
  },
  {
    ru: "Они играли в футбол в 5 часов вчера.",
    topic: "Past Continuous", tip: "Конкретное время в прошлом = процесс.",
    accepted: ["They were playing football at 5 o'clock yesterday", "They were playing football at five yesterday"],
    words: ["They", "were", "playing", "football", "at", "5", "o'clock", "yesterday", "played"]
  },
  // --- Степени сравнения ---
  {
    ru: "Моя машина быстрее твоей.",
    topic: "Comparatives", tip: "Fast -> faster. Than — чем.",
    accepted: ["My car is faster than yours", "My car is faster than your car"],
    words: ["My", "car", "is", "faster", "than", "yours", "more", "fast"]
  },
  {
    ru: "Это самый лучший день в моей жизни.",
    topic: "Superlatives", tip: "Good -> better -> the best.",
    accepted: ["This is the best day of my life", "It is the best day of my life"],
    words: ["This", "is", "the", "best", "day", "of", "my", "life", "good", "better"]
  },
  // --- Вопросы ---
  {
    ru: "Где ты живешь?",
    topic: "Questions", tip: "Where + do + you + глагол.",
    accepted: ["Where do you live", "Where do you live now"],
    words: ["Where", "do", "you", "live", "are", "living"]
  },
  {
    ru: "Что ты сейчас делаешь?",
    topic: "Questions", tip: "What + are + you + doing (Continuous).",
    accepted: ["What are you doing", "What are you doing now"],
    words: ["What", "are", "you", "doing", "do", "now"]
  },
  {
    ru: "Почему ты вчера опоздал?",
    topic: "Questions", tip: "Why + did + you + глагол (без -ed во второй части).",
    accepted: ["Why were you late yesterday", "Why did you arrive late yesterday"],
    words: ["Why", "were", "you", "late", "yesterday", "did", "are"]
  },
  // --- Вежливые просьбы ---
  {
    ru: "Не могли бы вы сказать мне время?",
    topic: "Polite Requests", tip: "Could you tell me... — косвенный вопрос.",
    accepted: ["Could you tell me the time", "Could you tell me what time it is"],
    words: ["Could", "you", "tell", "me", "the", "time", "say", "what"]
  },
  {
    ru: "Можно мне чашку кофе, пожалуйста?",
    topic: "Polite Requests", tip: "Could I have... / Can I have...",
    accepted: ["Could I have a cup of coffee please", "Can I have a cup of coffee please"],
    words: ["Could", "I", "have", "a", "cup", "of", "coffee", "please", "give"]
  },
  // --- Планы и будущее ---
  {
    ru: "Я собираюсь навестить родителей на выходных.",
    topic: "Future Plans", tip: "Be going to — собираться что-то сделать.",
    accepted: ["I am going to visit my parents this weekend", "I'm going to visit my parents on the weekend"],
    words: ["I", "am", "going", "to", "visit", "my", "parents", "this", "weekend", "will"]
  },
  {
    ru: "Я позвоню тебе завтра.",
    topic: "Future Simple", tip: "Will + глагол для спонтанных решений или обещаний.",
    accepted: ["I will call you tomorrow", "I'll call you tomorrow"],
    words: ["I", "will", "call", "you", "tomorrow", "am", "calling"]
  },
  // --- Опыт и привычки ---
  {
    ru: "Он никогда не ест мясо.",
    topic: "Present Simple", tip: "Never + Present Simple. He = eats.",
    accepted: ["He never eats meat", "He never eats any meat"],
    words: ["He", "never", "eats", "meat", "is", "eating"]
  },
  {
    ru: "Раньше я жил в маленьком городе.",
    topic: "Past Simple", tip: "Used to / Past Simple (lived) для фактов в прошлом.",
    accepted: ["I used to live in a small town", "I lived in a small town"],
    words: ["I", "used", "to", "live", "in", "a", "small", "town", "living"]
  },
  // --- Артикли и предлоги ---
  {
    ru: "Я родился в 1998 году.",
    topic: "Prepositions", tip: "Годы требуют предлог in.",
    accepted: ["I was born in 1998", "I was born in the year 1998"],
    words: ["I", "was", "born", "in", "1998", "at", "on"]
  },
  {
    ru: "Встреча в понедельник в 9 утра.",
    topic: "Prepositions", tip: "Дни — on, точное время — at.",
    accepted: ["The meeting is on Monday at 9 am", "The meeting is on Monday at nine in the morning"],
    words: ["The", "meeting", "is", "on", "Monday", "at", "9", "am", "in"]
  },
  // --- Much / Many ---
  {
    ru: "У меня не так много времени.",
    topic: "Quantifiers", tip: "Time — неисчисляемое, поэтому much.",
    accepted: ["I don't have much time", "I do not have much time"],
    words: ["I", "don't", "have", "much", "time", "many"]
  },
  {
    ru: "Здесь слишком много людей.",
    topic: "Quantifiers", tip: "People — исчисляемое (мн.ч.), поэтому many.",
    accepted: ["There are too many people here", "There are a lot of people here"],
    words: ["There", "are", "too", "many", "people", "here", "much"]
  },
  // --- Внешность и характер ---
  {
    ru: "У нее длинные светлые волосы.",
    topic: "Appearance", tip: "Have got / has got для описания внешности.",
    accepted: ["She has long blonde hair", "She has got long blonde hair"],
    words: ["She", "has", "long", "blonde", "hair", "got", "is"]
  },
  {
    ru: "Он очень вежливый и щедрый.",
    topic: "Character", tip: "Прилагательные перед существительным или после to be.",
    accepted: ["He is very polite and generous", "He is a very polite and generous person"],
    words: ["He", "is", "very", "polite", "and", "generous", "a"]
  },
  // --- Еда и рестораны ---
  {
    ru: "Я бы хотел заказать пиццу.",
    topic: "Food", tip: "I would like (I'd like) to order...",
    accepted: ["I would like to order a pizza", "I'd like to order a pizza"],
    words: ["I", "would", "like", "to", "order", "a", "pizza", "want"]
  },
  {
    ru: "Счет, пожалуйста.",
    topic: "Food", tip: "The bill (в Англии) или the check (в США).",
    accepted: ["The bill please", "Can we have the bill please", "The check please"],
    words: ["The", "bill", "please", "check", "can"]
  },
  // --- Работа и учеба ---
  {
    ru: "Я готовлюсь к экзамену по английскому.",
    topic: "Work & Study", tip: "Prepare for — готовиться к.",
    accepted: ["I am preparing for my English exam", "I'm preparing for the English exam"],
    words: ["I", "am", "preparing", "for", "my", "English", "exam", "prepare"]
  },
  {
    ru: "Мне нужно закончить этот проект к пятнице.",
    topic: "Work & Study", tip: "Finish by — закончить к какому-то сроку.",
    accepted: ["I need to finish this project by Friday", "I have to finish this project by Friday"],
    words: ["I", "need", "to", "finish", "this", "project", "by", "Friday", "until"]
  },
  // --- Погода ---
  {
    ru: "На улице холодно и ветрено.",
    topic: "Weather", tip: "It is cold and windy. (It для погоды).",
    accepted: ["It is cold and windy outside", "It's cold and windy outside"],
    words: ["It", "is", "cold", "and", "windy", "outside", "weather"]
  },
  {
    ru: "Вчера была прекрасная погода.",
    topic: "Weather", tip: "The weather was... (прошлое время).",
    accepted: ["The weather was beautiful yesterday", "The weather was great yesterday"],
    words: ["The", "weather", "was", "beautiful", "yesterday", "is"]
  },
  // --- Хобби и свободное время ---
  {
    ru: "В свободное время я люблю читать книги.",
    topic: "Hobbies", tip: "In my free time I like... (like + -ing).",
    accepted: ["In my free time I like reading books", "I like reading books in my free time"],
    words: ["In", "my", "free", "time", "I", "like", "reading", "books", "read"]
  },
  {
    ru: "Мы собираемся пойти в кино на выходных.",
    topic: "Hobbies", tip: "Go to the cinema/movies.",
    accepted: ["We are going to the cinema this weekend", "We are going to the movies this weekend", "We will go to the cinema this weekend"],
    words: ["We", "are", "going", "to", "the", "cinema", "this", "weekend", "will"]
  }
];