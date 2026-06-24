// Находим кнопку бургера и контейнер шапки
const burgerBtn = document.getElementById('burger-btn');
const headerContainer = document.querySelector('.header__container');

// Слушаем клик по кнопке
burgerBtn.addEventListener('click', function() {
    // Метод toggle автоматически добавляет класс "open", если его нет, 
    // и удаляет, если он уже есть
    headerContainer.classList.toggle('open');
});
