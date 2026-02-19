/**
 * Telegram Parser Module
 * 
 * Парсит посты из Telegram-канала через Jina AI Reader
 * (обходит CORS ограничения)
 * 
 * Альтернатива: использовать RSS-канал https://r.jina.ai/http://t.me/s/lebeCook
 */

// Fallback данные (если парсинг не сработает)
const FALLBACK_POSTS = [
  {
    id: 'fallback-1',
    title: 'Боул с лососем и авокадо',
    text: 'Свежий лосось, рис с чёрным кунжутом, авокадо, эдамаме, огурец, соус понзу. Лёгкое и питательное блюдо для здорового обеда. Идеальный баланс белков, жиров и сложных углеводов.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=350&fit=crop',
    url: 'https://t.me/lebeCook',
    date: new Date().toISOString(),
    price: '890 ₽',
    weight: '450 г'
  },
  {
    id: 'fallback-2',
    title: 'Пицца Маргарита',
    text: 'Томатный соус сан-марцано, моцарелла буффало, свежий базилик, оливковое масло extra virgin. Классика в лучшем исполнении. Тесто готовим по неаполитанскому рецепту с 48-часовой ферментацией.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop',
    url: 'https://t.me/lebeCook',
    date: new Date().toISOString(),
    price: '750 ₽',
    weight: '350 г'
  },
  {
    id: 'fallback-3',
    title: 'Паста Карбонара',
    text: 'Спагетти, гуанчиале, яичный желток, пармезан, чёрный перец. Аутентичный римский рецепт без сливок. Секрет идеальной карбонары — в правильной температуре яичного соуса.',
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&h=350&fit=crop',
    url: 'https://t.me/lebeCook',
    date: new Date().toISOString(),
    price: '690 ₽',
    weight: '400 г'
  }
];

/**
 * Парсит HTML-контент и извлекает посты
 * @param {string} html - HTML-строка страницы
 * @returns {Array} - Массив постов
 */
function parseTelegramHTML(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const posts = [];
  
  // Ищем посты на странице t.me/s/channel
  const postElements = doc.querySelectorAll('.tgme_widget_message');
  
  postElements.forEach((post, index) => {
    try {
      // Извлекаем текст
      const textElement = post.querySelector('.js-message_reply_text, .tgme_widget_message_text');
      const text = textElement ? textElement.textContent.trim() : '';
      
      // Пропускаем пустые посты
      if (!text || text.length < 20) return;
      
      // Извлекаем изображение
      let image = null;
      const imageElement = post.querySelector('.tgme_widget_message_photo_wrap');
      if (imageElement) {
        const style = imageElement.getAttribute('style') || '';
        const match = style.match(/url\(['"]?([^'")]+)['"]?\)/);
        if (match) {
          image = match[1];
        }
      }
      
      // Если нет изображения, ищем в контенте
      if (!image) {
        const imgElement = post.querySelector('.tgme_widget_message_photo img');
        if (imgElement) {
          image = imgElement.src;
        }
      }
      
      // Извлекаем ссылку на пост
      const linkElement = post.querySelector('.tgme_widget_message_date a');
      const url = linkElement ? linkElement.href : 'https://t.me/lebeCook';
      
      // Извлекаем дату
      const dateElement = post.querySelector('.tgme_widget_message_date time');
      const date = dateElement ? dateElement.getAttribute('datetime') : new Date().toISOString();
      
      // Генерируем заголовок из первых слов текста
      const title = text.split('\n')[0].slice(0, 60) + (text.length > 60 ? '...' : '');
      
      // Пытаемся найти цену и вес в тексте
      const priceMatch = text.match(/(\d+\s*₽)/i);
      const weightMatch = text.match(/(\d+\s*[ггкК])/i);
      
      posts.push({
        id: `post-${index}`,
        title: title || 'Новое блюдо',
        text: text.slice(0, 200) + (text.length > 200 ? '...' : ''),
        image: image || `https://images.unsplash.com/photo-${1546069901 + index}?w=500&h=350&fit=crop`,
        url: url,
        date: date,
        price: priceMatch ? priceMatch[0] : 'по запросу',
        weight: weightMatch ? weightMatch[0] : '—'
      });
    } catch (e) {
      console.warn('Ошибка при парсинге поста:', e);
    }
  });
  
  return posts;
}

/**
 * Получает посты из Telegram через Jina AI Reader
 * @param {string} channelUrl - URL Telegram-канала
 * @returns {Promise<Array>} - Массив постов
 */
export async function fetchTelegramPosts(channelUrl = 'https://t.me/s/lebeCook') {
  // Используем Jina AI Reader для обхода CORS
  const jinaUrl = `https://r.jina.ai/${channelUrl}`;
  
  try {
    const response = await fetch(jinaUrl, {
      method: 'GET',
      headers: {
        'Accept': 'text/html',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const html = await response.text();
    const posts = parseTelegramHTML(html);
    
    // Возвращаем последние 3-5 постов
    return posts.slice(0, 5);
  } catch (error) {
    console.warn('Не удалось загрузить посты из Telegram, используем fallback:', error);
    return FALLBACK_POSTS;
  }
}

/**
 * Рендерит карточки постов в DOM
 * @param {Array} posts - Массив постов
 * @param {HTMLElement} container - Контейнер для карточек
 */
export function renderPosts(posts, container) {
  if (!container || !posts.length) {
    console.warn('Нет данных для рендеринга');
    return;
  }
  
  container.innerHTML = posts.map((post, index) => `
    <article class="card" data-post-id="${post.id}" style="transition-delay: ${index * 0.1}s">
      <div class="card__image">
        <img 
          src="${post.image}" 
          alt="${post.title}" 
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&h=350&fit=crop'"
        />
      </div>
      <div class="card__content">
        <h3 class="card__title">${escapeHTML(post.title)}</h3>
        <p class="card__description">${escapeHTML(post.text)}</p>
        <div class="card__meta">
          <span class="card__price">${post.price}</span>
          <span class="card__weight">${post.weight}</span>
        </div>
        <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="card__link">
          Смотреть в Telegram
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </article>
  `).join('');
  
  // Запускаем анимацию появления
  setTimeout(() => {
    const cards = container.querySelectorAll('.card');
    cards.forEach(card => {
      card.classList.add('is-visible');
    });
  }, 100);
}

/**
 * Экранирует HTML-символы
 * @param {string} text - Текст для экранирования
 * @returns {string} - Экранированный текст
 */
function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Получает посты с fallback данными
 * @returns {Promise<Array>} - Массив постов
 */
export async function getPosts() {
  const posts = await fetchTelegramPosts();
  return posts.length > 0 ? posts : FALLBACK_POSTS;
}

export default {
  fetchTelegramPosts,
  renderPosts,
  getPosts,
  FALLBACK_POSTS
};
