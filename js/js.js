document.addEventListener('DOMContentLoaded', function() {
    // Получаем все секции
    const sections = document.querySelectorAll('section');
    const container = document.querySelector('.container');

    // Создаем обертку для всех секций
    const wrapper = document.createElement('div');
    wrapper.className = 'sections-wrapper';
    wrapper.style.position = 'relative';
    wrapper.style.height = '100vh';
    wrapper.style.overflow = 'hidden';

    // Перемещаем все секции в обертку
    sections.forEach(section => {
        wrapper.appendChild(section.cloneNode(true));
        section.remove();
    });

    // Добавляем обертку в body
    document.body.appendChild(wrapper);

    // Обновляем ссылки на секции
    const newSections = wrapper.querySelectorAll('section');

    // Применяем стили для наложения
    newSections.forEach((section, index) => {
        section.style.position = 'absolute';
        section.style.top = '0';
        section.style.left = '0';
        section.style.width = '100%';
        section.style.height = '100%';
        section.style.opacity = '0';
        section.style.transition = 'opacity 0.8s ease-in-out';
        section.style.zIndex = index + 1;
        section.style.overflowY = 'auto';
    });

    // Показываем первую секцию
    newSections[0].style.opacity = '1';

    // Функция для переключения секций
    let currentSection = 0;

    function showSection(index) {
        // Скрываем все секции
        newSections.forEach(section => {
            section.style.opacity = '0';
        });

        // Показываем нужную секцию
        newSections[index].style.opacity = '1';
        currentSection = index;
    }

    // Обработчик колесика мыши
    wrapper.addEventListener('wheel', function(e) {
        e.preventDefault();

        if (e.deltaY > 0) {
            // Скролл вниз - следующая секция
            if (currentSection < newSections.length - 1) {
                showSection(currentSection + 1);
            }
        } else {
            // Скролл вверх - предыдущая секция
            if (currentSection > 0) {
                showSection(currentSection - 1);
            }
        }
    });

    // Обработчик касаний для мобильных устройств
    let touchStartY = 0;

    wrapper.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });

    wrapper.addEventListener('touchend', function(e) {
        const touchEndY = e.changedTouches[0].clientY;
        const diff = touchStartY - touchEndY;

        if (Math.abs(diff) > 50) { // Минимальное расстояние свайпа
            if (diff > 0) {
                // Свайп вверх - следующая секция
                if (currentSection < newSections.length - 1) {
                    showSection(currentSection + 1);
                }
            } else {
                // Свайп вниз - предыдущая секция
                if (currentSection > 0) {
                    showSection(currentSection - 1);
                }
            }
        }
    });

    // Отключаем стандартный скролл
    document.body.style.overflow = 'hidden';

    // Добавляем индикаторы навигации
    const navDots = document.createElement('div');
    navDots.className = 'section-nav-dots';
    navDots.style.position = 'fixed';
    navDots.style.right = '20px';
    navDots.style.top = '50%';
    navDots.style.transform = 'translateY(-50%)';
    navDots.style.zIndex = '1000';

    newSections.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.style.width = '12px';
        dot.style.height = '12px';
        dot.style.borderRadius = '50%';
        dot.style.backgroundColor = index === 0 ? '#000' : '#ccc';
        dot.style.margin = '10px 0';
        dot.style.cursor = 'pointer';
        dot.style.transition = 'background-color 0.3s';

        dot.addEventListener('click', () => showSection(index));
        navDots.appendChild(dot);
    });

    document.body.appendChild(navDots);

    // Обновляем точки при переключении секций
    function updateNavDots() {
        const dots = navDots.querySelectorAll('div');
        dots.forEach((dot, index) => {
            dot.style.backgroundColor = index === currentSection ? '#000' : '#ccc';
        });
    }

    // Модифицируем функцию showSection для обновления точек
    const originalShowSection = showSection;
    showSection = function(index) {
        originalShowSection(index);
        updateNavDots();
    };
});