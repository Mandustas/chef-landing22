/**
 * Main JavaScript Module
 * Инициализация лендинга, анимации, обработка форм
 */

import './style.css';
import { fetchTelegramPosts, renderPosts } from './telegram.js';

// ===================================
// DOM Elements
// ===================================
const elements = {
  menuGrid: null,
  menuLoader: null,
  menuFallback: null,
  contactForm: null,
  animateOnScroll: null
};

// ===================================
// Initialization
// ===================================
document.addEventListener('DOMContentLoaded', () => {
  cacheElements();
  initScrollAnimations();
  initSmoothScroll();
  initMenu();
  initContactForm();
  initPhoneMask();
});

/**
 * Кэширует DOM элементы
 */
function cacheElements() {
  elements.menuGrid = document.getElementById('menuGrid');
  elements.menuLoader = document.getElementById('menuLoader');
  elements.menuFallback = document.getElementById('menuFallback');
  elements.contactForm = document.getElementById('contactForm');
  elements.animateOnScroll = document.querySelectorAll('.animate-on-scroll');
}

// ===================================
// Scroll Animations (Intersection Observer)
// ===================================
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elements.animateOnScroll.forEach(el => {
    observer.observe(el);
  });
}

// ===================================
// Smooth Scroll for Anchor Links
// ===================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ===================================
// Menu / Telegram Integration
// ===================================
async function initMenu() {
  if (!elements.menuGrid || !elements.menuLoader) return;

  try {
    // Показываем лоадер
    elements.menuLoader.style.display = 'flex';
    elements.menuGrid.innerHTML = '';

    // Загружаем посты с таймаутом
    const posts = await Promise.race([
      fetchTelegramPosts('https://t.me/s/lebeCook'),
      timeoutPromise(8000)
    ]);

    // Скрываем лоадер
    elements.menuLoader.style.display = 'none';

    if (posts && posts.length > 0) {
      renderPosts(posts, elements.menuGrid);
    } else {
      showFallback();
    }
  } catch (error) {
    console.error('Ошибка загрузки меню:', error);
    elements.menuLoader.style.display = 'none';
    showFallback();
  }
}

/**
 * Показывает fallback контент
 */
function showFallback() {
  if (elements.menuFallback) {
    elements.menuFallback.style.display = 'block';
    // Запускаем анимацию карточек
    setTimeout(() => {
      const cards = elements.menuFallback.querySelectorAll('.card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('is-visible');
        }, index * 100);
      });
    }, 100);
  }
}

/**
 * Promise для таймаута
 * @param {number} ms - Время в миллисекундах
 * @returns {Promise}
 */
function timeoutPromise(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Timeout')), ms);
  });
}

// ===================================
// Contact Form Handler
// ===================================
function initContactForm() {
  if (!elements.contactForm) return;

  elements.contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(elements.contactForm);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      message: formData.get('message')
    };

    // Валидация
    if (!validateForm(data)) return;

    // Имитация отправки (в реальности здесь будет fetch к вашему API)
    const submitBtn = elements.contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;

    try {
      // Симуляция задержки сети
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Успешная отправка
      showNotification('Спасибо! Ваша заявка отправлена. Я свяжусь с вами в ближайшее время.', 'success');
      elements.contactForm.reset();
    } catch (error) {
      showNotification('Произошла ошибка. Пожалуйста, свяжитесь со мной напрямую в Telegram.', 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

/**
 * Валидация формы
 * @param {Object} data - Данные формы
 * @returns {boolean}
 */
function validateForm(data) {
  if (!data.name || data.name.trim().length < 2) {
    showNotification('Пожалуйста, введите корректное имя', 'error');
    return false;
  }

  if (!data.phone || data.phone.replace(/\D/g, '').length < 10) {
    showNotification('Пожалуйста, введите корректный номер телефона', 'error');
    return false;
  }

  return true;
}

// ===================================
// Phone Mask
// ===================================
function initPhoneMask() {
  const phoneInput = document.getElementById('phone');
  if (!phoneInput) return;

  phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
      if (value[0] === '7' || value[0] === '8') {
        value = value.slice(1);
      }
      
      value = value.slice(0, 10);
      
      let formatted = '+7';
      if (value.length > 0) formatted += ' (' + value.slice(0, 3);
      if (value.length > 3) formatted += ') ' + value.slice(3, 6);
      if (value.length > 6) formatted += '-' + value.slice(6, 8);
      if (value.length > 8) formatted += '-' + value.slice(8, 10);
      
      e.target.value = formatted;
    }
  });

  phoneInput.addEventListener('focus', (e) => {
    if (!e.target.value) {
      e.target.value = '+7 (';
    }
  });

  phoneInput.addEventListener('blur', (e) => {
    if (e.target.value === '+7 (') {
      e.target.value = '';
    }
  });
}

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'info') {
  // Удаляем существующие уведомления
  const existing = document.querySelector('.notification-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `notification-toast notification-toast--${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    padding: 16px 24px;
    background: ${type === 'success' ? '#2d4a3e' : type === 'error' ? '#c75b39' : '#1a2a3a'};
    color: white;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideInRight 0.3s ease;
    max-width: 400px;
    font-size: 0.95rem;
    line-height: 1.5;
  `;

  document.body.appendChild(toast);

  // Добавляем keyframes анимацию если ещё нет
  if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideInRight {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOutRight {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Автоматическое скрытие через 5 секунд
  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

// ===================================
// Utility Functions
// ===================================

/**
 * Debounce функция
 * @param {Function} func - Функция для debouncing
 * @param {number} wait - Время ожидания в мс
 * @returns {Function}
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle функция
 * @param {Function} func - Функция для throttling
 * @param {number} limit - Лимит в мс
 * @returns {Function}
 */
export function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ===================================
// Export for external use
// ===================================
export {
  initMenu,
  showNotification
};
