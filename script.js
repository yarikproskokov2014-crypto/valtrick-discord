// Главная функция, которая запускается при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех функций
    initNavigation();
    initScrollEffects();
    initAnimations();
    initCounters();
    initTimer();
    initModal();
    initCurrentYear();
    
    console.log('Сайт для продвижения Discord канала успешно загружен!');
});

// Навигация и мобильное меню
function initNavigation() {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links a');
    
    // Мобильное меню
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Закрытие меню при клике на ссылку
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Изменение header при прокрутке
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Эффекты при прокрутке
function initScrollEffects() {
    const backToTop = document.getElementById('backToTop');
    
    // Кнопка "Наверх"
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    // Плавный скролл к верху
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Плавный скролл по якорным ссылкам
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Анимации появления элементов
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами с классом .hidden
    document.querySelectorAll('.hidden').forEach(el => {
        observer.observe(el);
    });
    
    // Анимация для hero секции при загрузке
    const heroContent = document.querySelector('.hero-content');
    setTimeout(() => {
        heroContent.classList.add('show');
    }, 300);
}

// Анимированные счетчики
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Скорость анимации
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-count');
                const count = +counter.innerText;
                
                if (count < target) {
                    // Анимация для больших чисел
                    const increment = target / speed;
                    
                    const updateCounter = () => {
                        const currentCount = +counter.innerText.replace('+', '');
                        
                        if (currentCount < target) {
                            counter.innerText = Math.ceil(currentCount + increment) + '+';
                            setTimeout(updateCounter, 1);
                        } else {
                            counter.innerText = target + '+';
                        }
                    };
                    
                    updateCounter();
                }
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Таймер обратного отсчета
function initTimer() {
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // Устанавливаем дату следующего турнира (завтра в 20:00)
    const now = new Date();
    const nextTournament = new Date();
    nextTournament.setDate(now.getDate() + 1);
    nextTournament.setHours(20, 0, 0, 0);
    
    function updateTimer() {
        const currentTime = new Date();
        const timeDifference = nextTournament - currentTime;
        
        if (timeDifference > 0) {
            const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
            
            daysElement.textContent = days.toString().padStart(2, '0');
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Если время истекло, установить следующий турнир через день
            nextTournament.setDate(nextTournament.getDate() + 1);
        }
    }
    
    // Обновляем таймер каждую секунду
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Модальное окно подтверждения
function initModal() {
    const modal = document.getElementById('confirmationModal');
    const discordLink = document.getElementById('discordLink');
    const closeModal = document.querySelector('.close-modal');
    const cancelButton = document.getElementById('cancelButton');
    const confirmButton = document.getElementById('confirmButton');
    const discordLinks = document.querySelectorAll('a[href*="discord.gg"]');
    
    // Функция открытия модального окна
    function openModal(e) {
        e.preventDefault();
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    // Функция закрытия модального окна
    function closeModalFunc() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Открытие модального окна при клике на ссылку Discord
    discordLinks.forEach(link => {
        link.addEventListener('click', openModal);
    });
    
    // Закрытие модального окна
    closeModal.addEventListener('click', closeModalFunc);
    cancelButton.addEventListener('click', closeModalFunc);
    
    // Подтверждение перехода
    confirmButton.addEventListener('click', function() {
        window.open('https://discord.gg/example', '_blank');
        closeModalFunc();
    });
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
}

// Установка текущего года в футере
function initCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Дополнительные эффекты
function initAdditionalEffects() {
    // Эффект параллакса для hero секции
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });
    
    // Добавление класса активного элемента навигации
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Вызов дополнительных эффектов
initAdditionalEffects();