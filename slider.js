// Ждём, когда загрузится страница
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider-container');
    const slides = document.querySelector('.slides');
    const slideItems = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const dotsContainer = document.querySelector('.dots-container');
    
    let currentIndex = 0;
    const totalSlides = slideItems.length;
    
    // Переменные для свайпов
    let touchStartX = 0;
    let touchEndX = 0;
    let isSwiping = false;
    
    // Создаём точки навигации
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.dataset.index = i;
        dotsContainer.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.dot');
    
    // Функция для обновления положения слайдера и активной точки
    function updateSlider(index) {
        // Зацикливание
        if (index < 0) {
            currentIndex = totalSlides - 1;
        } else if (index >= totalSlides) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        
        // Сдвигаем слайдер
        slides.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Обновляем активную точку
        dots.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    // Обработчики для кнопок
    prevBtn.addEventListener('click', () => {
        updateSlider(currentIndex - 1);
    });
    
    nextBtn.addEventListener('click', () => {
        updateSlider(currentIndex + 1);
    });
    
    // Обработчики для точек
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.dataset.index);
            updateSlider(index);
        });
    });
    
    // *** НОВЫЙ КОД: Обработка свайпов (перелистывания пальцем) ***
    
    // Событие начала касания
    slides.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        isSwiping = true;
    }, {passive: true});
    
    // Событие окончания касания
    slides.addEventListener('touchend', (e) => {
        if (!isSwiping) return;
        
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        isSwiping = false;
    }, {passive: true});
    
    // Функция определения направления свайпа
    function handleSwipe() {
        const swipeThreshold = 50; // Минимальное расстояние для свайпа (в пикселях)
        const swipeDistance = touchEndX - touchStartX;
        
        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                // Свайп вправо → предыдущий слайд
                updateSlider(currentIndex - 1);
            } else {
                // Свайп влево → следующий слайд
                updateSlider(currentIndex + 1);
            }
        }
    }
    
    // Для мыши (если хочешь, чтобы и на компьютере можно было таскать)
    // Это опционально, но добавим для полноты
    
    let mouseStartX = 0;
    let mouseEndX = 0;
    let isDragging = false;
    
    slides.addEventListener('mousedown', (e) => {
        mouseStartX = e.screenX;
        isDragging = true;
        e.preventDefault(); // Предотвращаем выделение текста
    });
    
    slides.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        
        mouseEndX = e.screenX;
        const dragDistance = mouseEndX - mouseStartX;
        const dragThreshold = 50;
        
        if (Math.abs(dragDistance) > dragThreshold) {
            if (dragDistance > 0) {
                updateSlider(currentIndex - 1);
            } else {
                updateSlider(currentIndex + 1);
            }
        }
        isDragging = false;
    });
    
    slides.addEventListener('mouseleave', () => {
        isDragging = false;
    });
    
    // Инициализация
    updateSlider(0);
});