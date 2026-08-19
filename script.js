document.addEventListener('DOMContentLoaded', function () {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const messageDiv = document.getElementById('message');
    const container = document.querySelector('.container');
    const buttonsContainer = document.querySelector('.buttons');

    // Запоминаем начальное положение кнопки "Нет"
    let noBtnOriginalPosition = null;

    // Функция для безопасного перемещения кнопки "Нет"
    function moveNoButton() {
        // Получаем размеры окна
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        // Получаем размеры кнопки "Нет"
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // Получаем размеры кнопки "Да"
        const yesBtnRect = yesBtn.getBoundingClientRect();

        // Отступы от краёв экрана (чтобы кнопка не вылетала)
        const padding = 20;

        // Максимальные координаты (с учётом размеров кнопки)
        const maxX = windowWidth - btnWidth - padding;
        const maxY = windowHeight - btnHeight - padding;

        // Минимальные координаты (чтобы не улетала вверх/влево)
        const minX = padding;
        const minY = padding;

        // Пытаемся найти безопасное место для кнопки
        let attempts = 0;
        let foundSafePosition = false;
        let randomX, randomY;

        while (!foundSafePosition && attempts < 50) {
            // Генерируем случайные координаты
            randomX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
            randomY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;

            // Проверяем, не пересекается ли с кнопкой "Да"
            const noBtnRect = {
                left: randomX,
                right: randomX + btnWidth,
                top: randomY,
                bottom: randomY + btnHeight
            };

            // Проверяем пересечение с кнопкой "Да" (с запасом в 30px)
            const margin = 30;
            const isOverlapping = !(
                noBtnRect.right + margin < yesBtnRect.left ||
                noBtnRect.left - margin > yesBtnRect.right ||
                noBtnRect.bottom + margin < yesBtnRect.top ||
                noBtnRect.top - margin > yesBtnRect.bottom
            );

            // Проверяем, что кнопка не выходит за пределы экрана
            const isWithinBounds = (
                randomX >= padding &&
                randomX + btnWidth <= windowWidth - padding &&
                randomY >= padding &&
                randomY + btnHeight <= windowHeight - padding
            );

            if (!isOverlapping && isWithinBounds) {
                foundSafePosition = true;
            }

            attempts++;
        }

        // Если безопасное место не найдено, ставим в угол
        if (!foundSafePosition) {
            randomX = padding;
            randomY = padding;
        }

        // Перемещаем кнопку
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.zIndex = '9999';

        // Меняем текст на жалобный
        const sadMessages = [
            'Ну пожалуйста! 🥺',
            'Ты серьёзно? 😢',
            'Я так не играю! 😭',
            'Подумай ещё! 💔',
            'А если я заплачу? 😿',
            'Ты же меня любишь! ❤️‍🩹',
            'Ну не надо! 😩',
            'Я обижусь! 😤',
            'Попробуй ещё раз! 🤡',
            'Да ты издеваешься! 🤣'
        ];
        const randomIndex = Math.floor(Math.random() * sadMessages.length);
        noBtn.textContent = sadMessages[randomIndex];

        // Меняем цвет
        const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        noBtn.style.background = randomColor;

        // Добавляем лёгкий поворот
        const rotation = (Math.random() - 0.5) * 20;
        noBtn.style.transform = 'rotate(' + rotation + 'deg) scale(1.05)';
    }

    // При наведении мыши — убегаем
    noBtn.addEventListener('mouseover', function (e) {
        e.preventDefault();
        moveNoButton();
    });

    // При клике — тоже убегаем (на случай, если поймают)
    noBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        moveNoButton();
    });

    // Для мобильных устройств (касание пальцем)
    noBtn.addEventListener('touchstart', function (e) {
        e.preventDefault();
        moveNoButton();
    });

    // Кнопка "Да" — счастье и любовь
    yesBtn.addEventListener('click', function () {
        // Прячем кнопки
        buttonsContainer.style.display = 'none';

        // Показываем сообщение
        messageDiv.innerHTML = `
            ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️<br>
            <span style="font-size: 2.5rem; color: #ff3b6f;">
                Я ТАК РАД! 😍❤️
            </span><br>
            <span style="font-size: 1.4rem;">
                Ты — самая лучшая девушка на свете! 🌟<br>
                Я тебя очень сильно люблю! 💖<br>
                Жду с нетерпением! 🥰
            </span><br>
            ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️
            <br><br>
            <span style="font-size: 2rem; animation: float 1s ease-in-out infinite;">
                💋💕✨
            </span>
        `;

        createHearts();
        document.body.style.background = 'linear-gradient(135deg, #ff99aa, #ff4d6d)';
        document.querySelector('.container').style.background = 'rgba(255,255,255,0.9)';
    });

    // Функция для падающих сердечек
    function createHearts() {
        for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.fontSize = (Math.random() * 40 + 20) + 'px';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '-50px';
            heart.style.opacity = Math.random() * 0.8 + 0.2;
            heart.style.zIndex = '9998';
            heart.style.pointerEvents = 'none';
            heart.style.transition = 'all ' + (Math.random() * 3 + 2) + 's linear';
            document.body.appendChild(heart);

            setTimeout(() => {
                heart.style.top = '110vh';
                heart.style.transform = 'rotate(' + (Math.random() * 720) + 'deg)';
            }, 50);

            setTimeout(() => {
                heart.remove();
            }, 5000);
        }
    }
});
