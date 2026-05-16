// Все слова, разделённые по темам
const wordThemes = {
    all: [
        'солнце', 'облако', 'радуга', 'кошка', 'собака', 'кролик',
        'книга', 'ручка', 'тетрадь', 'яблоко', 'груша', 'слива',
        'дом', 'окно', 'дверь', 'мяч', 'кукла', 'машина',
        'вода', 'небо', 'земля', 'мама', 'папа', 'брат',
        'стул', 'стол', 'кровать', 'рыба', 'птица', 'змея',
        'апельсин', 'банан', 'виноград', 'гитара', 'скрипка', 'флейта',
        'ракета', 'спутник', 'орбита', 'учитель', 'врач', 'повар',
        'океан', 'река', 'озеро', 'футбол', 'хоккей', 'теннис',
        'картина', 'портрет', 'пейзаж', 'шоколад', 'печенье', 'торт',
        'автобус', 'трамвай', 'метро', 'весна', 'лето', 'осень',
        'библиотека', 'энциклопедия', 'университет', 'астрономия', 'биология', 'география',
        'путешествие', 'приключение', 'экспедиция', 'фейерверк', 'иллюминация', 'декорация',
        'электричество', 'напряжение', 'сопротивление', 'фотография', 'кинематограф', 'телевидение',
        'правительство', 'конституция', 'законодательство', 'атмосфера', 'биосфера', 'гидросфера',
        'математика', 'геометрия', 'алгебра', 'эксперимент', 'исследование', 'наблюдение',
        'кенгуру', 'бегемот', 'носорог', 'дельфин', 'акула', 'осьминог',
        'панда', 'коала', 'жираф', 'павлин', 'фламинго', 'пеликан',
        'хамелеон', 'геккон', 'игуана', 'архитектор', 'дизайнер', 'инженер',
        'журналист', 'редактор', 'корреспондент', 'программист', 'хакер', 'тестировщик',
        'археолог', 'палеонтолог', 'антрополог', 'визажист', 'стилист', 'парикмахер',
        'лазанья', 'равиоли', 'паста', 'суши', 'роллы', 'сашими',
        'капучино', 'латте', 'эспрессо', 'чизкейк', 'тирамису', 'эклер',
        'карпаччо', 'ризотто', 'паэлья', 'водопад', 'гейзер', 'вулкан',
        'тундра', 'тайга', 'пустыня', 'радуга', 'молния', 'гроза',
        'айсберг', 'ледник', 'лавина', 'цунами', 'ураган', 'смерч',
        'смартфон', 'планшет', 'ноутбук', 'квадрокоптер', 'дрон', 'робот',
        'принтер', 'сканер', 'модем', 'джойстик', 'геймпад', 'контроллер',
        'проектор', 'монитор', 'клавиатура', 'единорог', 'дракон', 'грифон',
        'волшебник', 'маг', 'чародей', 'замок', 'крепость', 'дворец',
        'заклинание', 'амулет', 'талисман', 'принцесса', 'рыцарь', 'король'
    ],
    easy: [
        'солнце', 'облако', 'радуга', 'кошка', 'собака', 'кролик',
        'книга', 'ручка', 'тетрадь', 'яблоко', 'груша', 'слива',
        'дом', 'окно', 'дверь', 'мяч', 'кукла', 'машина',
        'вода', 'небо', 'земля', 'мама', 'папа', 'брат',
        'стул', 'стол', 'кровать', 'рыба', 'птица', 'змея'
    ],
        medium: [
        'апельсин', 'банан', 'виноград', 'гитара', 'скрипка', 'флейта',
        'ракета', 'спутник', 'орбита', 'учитель', 'врач', 'повар',
        'океан', 'река', 'озеро', 'футбол', 'хоккей', 'теннис',
        'картина', 'портрет', 'пейзаж', 'шоколад', 'печенье', 'торт',
        'автобус', 'трамвай', 'метро', 'весна', 'лето', 'осень'
    ],
    hard: [
        'библиотека', 'энциклопедия', 'университет', 'астрономия', 'биология', 'география',
        'путешествие', 'приключение', 'экспедиция', 'фейерверк', 'иллюминация', 'декорация',
        'электричество', 'напряжение', 'сопротивление', 'фотография', 'кинематограф', 'телевидение',
        'правительство', 'конституция', 'законодательство', 'атмосфера', 'биосфера', 'гидросфера',
        'математика', 'геометрия', 'алгебра', 'эксперимент', 'исследование', 'наблюдение'
    ],
    animals: [
        'кенгуру', 'бегемот', 'носорог', 'дельфин', 'акула', 'осьминог',
        'панда', 'коала', 'жираф', 'павлин', 'фламинго', 'пеликан',
        'хамелеон', 'геккон', 'игуана'
    ],
    professions: [
        'архитектор', 'дизайнер', 'инженер',
        'журналист', 'редактор', 'корреспондент', 'программист', 'хакер', 'тестировщик',
        'археолог', 'палеонтолог', 'антрополог', 'визажист', 'стилист', 'парикмахер'
    ],
    food: [
        'лазанья', 'равиоли', 'паста', 'суши', 'роллы', 'сашими',
        'капучино', 'латте', 'эспрессо', 'чизкейк', 'тирамису', 'эклер',
        'карпаччо', 'ризотто', 'паэлья'
    ],
    nature: [
        'водопад', 'гейзер', 'вулкан',
        'тундра', 'тайга', 'пустыня', 'радуга', 'молния', 'гроза',
        'айсберг', 'ледник', 'лавина', 'цунами', 'ураган', 'смерч'
    ],
    tech: [
        'смартфон', 'планшет', 'ноутбук', 'квадрокоптер', 'дрон', 'робот',
        'принтер', 'сканер', 'модем', 'джойстик', 'геймпад', 'контроллер',
        'проектор', 'монитор', 'клавиатура'
    ],
    fantasy: [
        'единорог', 'дракон', 'грифон',
        'волшебник', 'маг', 'чародей', 'замок', 'крепость', 'дворец',
        'заклинание', 'амулет', 'талисман', 'принцесса', 'рыцарь', 'король'
    ]
};

let currentWord = '';
let guessedLetters = [];
let remainingAttempts = 6;
let currentTheme = 'all'; // Тема по умолчанию

// Функция выбора темы
function selectTheme(theme) {
    currentTheme = theme;

    // Обновляем стили кнопок
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Показываем игровой контейнер
    document.getElementById('gameContainer').classList.add('visible');

    // Запускаем игру с выбранной темой
    startGame();
}

// Функция запуска новой игры
function startGame() {
    // Выбираем случайное слово из текущей темы
    const themeWords = wordThemes[currentTheme];
    currentWord = themeWords[Math.floor(Math.random() * themeWords.length)].toLowerCase();
    guessedLetters = [];
    remainingAttempts = 6;

    // Очищаем сообщение
    document.getElementById('message').textContent = '';
    document.getElementById('message').style.color = 'black';

    // Создаём клавиатуру
    createKeyboard();

    // Отображаем слово с подчёркиваниями
    updateWordDisplay();

    // Обновляем изображение виселицы
    updateHangmanImage();

    // Отладка
    debugGameState();
}

// Создаём виртуальную клавиатуру
function createKeyboard() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = '';

    const alphabet = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';

    for (let letter of alphabet) {
        const key = document.createElement('div');
        key.className = 'key';
        key.textContent = letter.toUpperCase();
        key.addEventListener('click', handleGuessWrapper);
        keyboard.appendChild(key);
    }
}

// Функция‑обёртка для обработки кликов
function handleGuessWrapper(event) {
    const letter = event.target.textContent.toLowerCase();
    handleGuess(letter);
}

// Обработка нажатия на букву
function handleGuess(letter) {
    // Проверяем, что буква ещё не была выбрана
    if (guessedLetters.includes(letter)) return;

    // Добавляем букву в массив угаданных
    guessedLetters.push(letter);

    // Отключаем кнопку
    const keys = document.querySelectorAll('.key');
    keys.forEach(key => {
        if (key.textContent.toLowerCase() === letter) {
            key.classList.add('disabled');
        }
    });

    // Проверяем, есть ли буква в слове
    if (!currentWord.includes(letter)) {
        remainingAttempts--;
    }

    // Обновляем отображение
    updateWordDisplay();
    updateHangmanImage();
    checkGameEnd();

    // Отладка после каждого хода
    debugGameState();
}

// Обновляем отображение слова
function updateWordDisplay() {
    const wordDisplay = document.getElementById('wordDisplay');
    let display = '';

    for (let letter of currentWord) {
        if (guessedLetters.includes(letter)) {
            display += letter.toUpperCase() + ' ';
        } else {
            display += '_ ';
        }
    }

    wordDisplay.textContent = display;
}

// Обновляем изображение виселицы (используем SVG)
function updateHangmanImage() {
    const image = document.getElementById('hangmanImage');

    // Очистка предыдущего изображения
    image.innerHTML = '';

    // Создаём SVG‑элемент
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '200');
    svg.setAttribute('height', '200');

    // Базовые элементы виселицы (всегда присутствуют)
    const base = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    base.setAttribute('x', '20');
    base.setAttribute('y', '180');
    base.setAttribute('width', '120');
    base.setAttribute('height', '10');
    base.setAttribute('fill', 'brown');

    const pole = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    pole.setAttribute('x', '40');
    pole.setAttribute('y', '20');
    pole.setAttribute('width', '10');
    pole.setAttribute('height', '160');
    pole.setAttribute('fill', 'brown');

    const beam = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    beam.setAttribute('x', '40');
    beam.setAttribute('y', '20');
    beam.setAttribute('width', '80');
    beam.setAttribute('height', '10');
    beam.setAttribute('fill', 'brown');

    const rope = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    rope.setAttribute('x1', '120');
    rope.setAttribute('y1', '30');
    rope.setAttribute('x2', '120');
    rope.setAttribute('y2', '50');
    rope.setAttribute('stroke', 'black');
    rope.setAttribute('stroke-width', '3');

        svg.appendChild(base);
    svg.appendChild(pole);
    svg.appendChild(beam);
    svg.appendChild(rope);

    // Добавляем части тела в зависимости от количества попыток
    if (remainingAttempts < 6) {
        // Голова
        const head = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        head.setAttribute('cx', '120');
        head.setAttribute('cy', '60');
        head.setAttribute('r', '15');
        head.setAttribute('fill', 'none');
        head.setAttribute('stroke', 'black');
        svg.appendChild(head);
    }
    if (remainingAttempts < 5) {
        // Тело
        const body = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        body.setAttribute('x1', '120');
        body.setAttribute('y1', '75');
        body.setAttribute('x2', '120');
        body.setAttribute('y2', '120');
        body.setAttribute('stroke', 'black');
        body.setAttribute('stroke-width', '3');
        svg.appendChild(body);
    }
    if (remainingAttempts < 4) {
        // Левая рука
        const leftArm = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        leftArm.setAttribute('x1', '120');
        leftArm.setAttribute('y1', '90');
        leftArm.setAttribute('x2', '100');
        leftArm.setAttribute('y2', '80');
        leftArm.setAttribute('stroke', 'black');
        leftArm.setAttribute('stroke-width', '3');
        svg.appendChild(leftArm);
    }
    if (remainingAttempts < 3) {
        // Правая рука
        const rightArm = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        rightArm.setAttribute('x1', '120');
        rightArm.setAttribute('y1', '90');
        rightArm.setAttribute('x2', '140');
        rightArm.setAttribute('y2', '80');
        rightArm.setAttribute('stroke', 'black');
        rightArm.setAttribute('stroke-width', '3');
        svg.appendChild(rightArm);
    }
    if (remainingAttempts < 2) {
        // Левая нога
        const leftLeg = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        leftLeg.setAttribute('x1', '120');
        leftLeg.setAttribute('y1', '120');
        leftLeg.setAttribute('x2', '100');
        leftLeg.setAttribute('y2', '140');
        leftLeg.setAttribute('stroke', 'black');
        leftLeg.setAttribute('stroke-width', '3');
        svg.appendChild(leftLeg);
    }
    if (remainingAttempts < 1) {
        // Правая нога
        const rightLeg = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        rightLeg.setAttribute('x1', '120');
        rightLeg.setAttribute('y1', '120');
        rightLeg.setAttribute('x2', '140');
        rightLeg.setAttribute('y2', '140');
        rightLeg.setAttribute('stroke', 'black');
        rightLeg.setAttribute('stroke-width', '3');
        svg.appendChild(rightLeg);
    }

    image.appendChild(svg);
}

// Проверяем конец игры
function checkGameEnd() {
    const message = document.getElementById('message');

    // Проверка победы: все буквы слова угаданы
    const allLettersGuessed = currentWord.split('').every(letter =>
        guessedLetters.includes(letter)
    );

    if (allLettersGuessed) {
        message.textContent = 'Поздравляем! Вы выиграли!';
        message.style.color = 'green';
        disableKeyboard();
        return;
    }

    // Проверка поражения: попытки закончились
    if (remainingAttempts === 0) {
        message.textContent = `Игра окончена! Загаданное слово: ${currentWord.toUpperCase()}`;
        message.style.color = 'red';
        disableKeyboard();
    }
}

// Отключаем клавиатуру после окончания игры
function disableKeyboard() {
    const keys = document.querySelectorAll('.key');
    keys.forEach(key => {
        key.classList.add('disabled');
        key.removeEventListener('click', handleGuessWrapper);
    });
}

// Дополнительная функция для отладки — показывает текущее состояние
function debugGameState() {
    console.log('=== СОСТОЯНИЕ ИГРЫ ===');
    console.log('Текущая тема:', currentTheme);
    console.log('Текущее слово:', currentWord);
    console.log('Угаданные буквы:', guessedLetters);
    console.log('Оставшиеся попытки:', remainingAttempts);
    console.log('=====================');
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Назначаем обработчики для кнопок выбора темы
    document.querySelectorAll('.theme-btn').forEach(button => {
        button.addEventListener('click', function() {
            selectTheme(this.getAttribute('data-theme'));
        });
    });

    // По умолчанию выбираем тему «Все слова» и делаем кнопку активной
    const allWordsButton = document.querySelector('[data-theme="all"]');
    allWordsButton.classList.add('active');
});

// Запускаем игру при загрузке страницы (с темой по умолчанию)
window.onload = function() {
    startGame();
};
