document.addEventListener('DOMContentLoaded', function () {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const messageDiv = document.getElementById('message');

    // Убегающая кнопка "Нет"
    noBtn.addEventListener('mouseover', function () {
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const btnRect = noBtn.getBoundingClientRect();
        const btnWidth = btnRect.width;
        const btnHeight = btnRect.height;

        const maxX = windowWidth - btnWidth - 20;
        const maxY = windowHeight - btnHeight - 20;

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.zIndex = '9999';

        const sadMessages = [
            'Ну пожалуйста! 🥺',
            'Ты серьёзно? 😢',
            'Я так не играю! 😭',
            'Подумай ещё! 💔',
            'А если я заплачу? 😿',
            'Ты же меня любишь! ❤️‍🩹',
            'Ну не надо! 😩',
            'Я обижусь! 😤',
            'Попробуй ещё раз!',
            'Да ты издеваешься! 🤣'
        ];
        const randomIndex = Math.floor(Math.random() * sadMessages.length);
        noBtn.textContent = sadMessages[randomIndex];

        const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        noBtn.style.background = randomColor;
        noBtn.style.transform = 'rotate(' + (Math.random() * 10 - 5) + 'deg) scale(1.1)';
    });

    // Если вдруг нажали на "Нет" — всё равно убегаем
    noBtn.addEventListener('click', function (e) {
        e.preventDefault();
        noBtn.dispatchEvent(new Event('mouseover'));
    });

    // Нажатие на "Да"
    yesBtn.addEventListener('click', function () {
        document.querySelector('.buttons').style.display = 'none';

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