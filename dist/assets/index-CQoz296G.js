(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();const S=[{id:"fallback-1",title:"Боул с лососем и авокадо",text:"Свежий лосось, рис с чёрным кунжутом, авокадо, эдамаме, огурец, соус понзу. Лёгкое и питательное блюдо для здорового обеда. Идеальный баланс белков, жиров и сложных углеводов.",image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=350&fit=crop",url:"https://t.me/lebeCook",date:new Date().toISOString(),price:"890 ₽",weight:"450 г"},{id:"fallback-2",title:"Пицца Маргарита",text:"Томатный соус сан-марцано, моцарелла буффало, свежий базилик, оливковое масло extra virgin. Классика в лучшем исполнении. Тесто готовим по неаполитанскому рецепту с 48-часовой ферментацией.",image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop",url:"https://t.me/lebeCook",date:new Date().toISOString(),price:"750 ₽",weight:"350 г"},{id:"fallback-3",title:"Паста Карбонара",text:"Спагетти, гуанчиале, яичный желток, пармезан, чёрный перец. Аутентичный римский рецепт без сливок. Секрет идеальной карбонары — в правильной температуре яичного соуса.",image:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&h=350&fit=crop",url:"https://t.me/lebeCook",date:new Date().toISOString(),price:"690 ₽",weight:"400 г"}];function L(r){const e=new DOMParser().parseFromString(r,"text/html"),n=[];return e.querySelectorAll(".tgme_widget_message").forEach((s,c)=>{try{const l=s.querySelector(".js-message_reply_text, .tgme_widget_message_text"),a=l?l.textContent.trim():"";if(!a||a.length<20)return;let m=null;const f=s.querySelector(".tgme_widget_message_photo_wrap");if(f){const b=(f.getAttribute("style")||"").match(/url\(['"]?([^'")]+)['"]?\)/);b&&(m=b[1])}if(!m){const u=s.querySelector(".tgme_widget_message_photo img");u&&(m=u.src)}const h=s.querySelector(".tgme_widget_message_date a"),x=h?h.href:"https://t.me/lebeCook",g=s.querySelector(".tgme_widget_message_date time"),_=g?g.getAttribute("datetime"):new Date().toISOString(),E=a.split(`
`)[0].slice(0,60)+(a.length>60?"...":""),p=a.match(/(\d+\s*₽)/i),y=a.match(/(\d+\s*[ггкК])/i);n.push({id:`post-${c}`,title:E||"Новое блюдо",text:a.slice(0,200)+(a.length>200?"...":""),image:m||`https://images.unsplash.com/photo-${1546069901+c}?w=500&h=350&fit=crop`,url:x,date:_,price:p?p[0]:"по запросу",weight:y?y[0]:"—"})}catch(l){console.warn("Ошибка при парсинге поста:",l)}}),n}async function k(r="https://t.me/s/lebeCook"){const t=`https://r.jina.ai/${r}`;try{const e=await fetch(t,{method:"GET",headers:{Accept:"text/html"}});if(!e.ok)throw new Error(`HTTP error! status: ${e.status}`);const n=await e.text();return L(n).slice(0,5)}catch(e){return console.warn("Не удалось загрузить посты из Telegram, используем fallback:",e),S}}function T(r,t){if(!t||!r.length){console.warn("Нет данных для рендеринга");return}t.innerHTML=r.map((e,n)=>`
    <article class="card" data-post-id="${e.id}" style="transition-delay: ${n*.1}s">
      <div class="card__image">
        <img 
          src="${e.image}" 
          alt="${e.title}" 
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&h=350&fit=crop'"
        />
      </div>
      <div class="card__content">
        <h3 class="card__title">${w(e.title)}</h3>
        <p class="card__description">${w(e.text)}</p>
        <div class="card__meta">
          <span class="card__price">${e.price}</span>
          <span class="card__weight">${e.weight}</span>
        </div>
        <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="card__link">
          Смотреть в Telegram
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </article>
  `).join(""),setTimeout(()=>{t.querySelectorAll(".card").forEach(n=>{n.classList.add("is-visible")})},100)}function w(r){const t=document.createElement("div");return t.textContent=r,t.innerHTML}const i={menuGrid:null,menuLoader:null,menuFallback:null,contactForm:null,animateOnScroll:null};document.addEventListener("DOMContentLoaded",()=>{F(),O(),C(),I(),$(),P()});function F(){i.menuGrid=document.getElementById("menuGrid"),i.menuLoader=document.getElementById("menuLoader"),i.menuFallback=document.getElementById("menuFallback"),i.contactForm=document.getElementById("contactForm"),i.animateOnScroll=document.querySelectorAll(".animate-on-scroll")}function O(){const r={root:null,rootMargin:"0px 0px -100px 0px",threshold:.1},t=new IntersectionObserver(e=>{e.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),t.unobserve(n.target))})},r);i.animateOnScroll.forEach(e=>{t.observe(e)})}function C(){document.querySelectorAll('a[href^="#"]').forEach(r=>{r.addEventListener("click",function(t){const e=this.getAttribute("href");if(e==="#")return;t.preventDefault();const n=document.querySelector(e);n&&n.scrollIntoView({behavior:"smooth",block:"start"})})})}async function I(){if(!(!i.menuGrid||!i.menuLoader))try{i.menuLoader.style.display="flex",i.menuGrid.innerHTML="";const r=await Promise.race([k("https://t.me/s/lebeCook"),M(8e3)]);i.menuLoader.style.display="none",r&&r.length>0?T(r,i.menuGrid):v()}catch(r){console.error("Ошибка загрузки меню:",r),i.menuLoader.style.display="none",v()}}function v(){i.menuFallback&&(i.menuFallback.style.display="block",setTimeout(()=>{i.menuFallback.querySelectorAll(".card").forEach((t,e)=>{setTimeout(()=>{t.classList.add("is-visible")},e*100)})},100))}function M(r){return new Promise((t,e)=>{setTimeout(()=>e(new Error("Timeout")),r)})}function $(){i.contactForm&&i.contactForm.addEventListener("submit",async r=>{r.preventDefault();const t=new FormData(i.contactForm),e={name:t.get("name"),phone:t.get("phone"),message:t.get("message")};if(!q(e))return;const n=i.contactForm.querySelector('button[type="submit"]'),o=n.textContent;n.textContent="Отправка...",n.disabled=!0;try{await new Promise(s=>setTimeout(s,1500)),d("Спасибо! Ваша заявка отправлена. Я свяжусь с вами в ближайшее время.","success"),i.contactForm.reset()}catch{d("Произошла ошибка. Пожалуйста, свяжитесь со мной напрямую в Telegram.","error")}finally{n.textContent=o,n.disabled=!1}})}function q(r){return!r.name||r.name.trim().length<2?(d("Пожалуйста, введите корректное имя","error"),!1):!r.phone||r.phone.replace(/\D/g,"").length<10?(d("Пожалуйста, введите корректный номер телефона","error"),!1):!0}function P(){const r=document.getElementById("phone");r&&(r.addEventListener("input",t=>{let e=t.target.value.replace(/\D/g,"");if(e.length>0){(e[0]==="7"||e[0]==="8")&&(e=e.slice(1)),e=e.slice(0,10);let n="+7";e.length>0&&(n+=" ("+e.slice(0,3)),e.length>3&&(n+=") "+e.slice(3,6)),e.length>6&&(n+="-"+e.slice(6,8)),e.length>8&&(n+="-"+e.slice(8,10)),t.target.value=n}}),r.addEventListener("focus",t=>{t.target.value||(t.target.value="+7 (")}),r.addEventListener("blur",t=>{t.target.value==="+7 ("&&(t.target.value="")}))}function d(r,t="info"){const e=document.querySelector(".notification-toast");e&&e.remove();const n=document.createElement("div");if(n.className=`notification-toast notification-toast--${t}`,n.textContent=r,n.style.cssText=`
    position: fixed;
    bottom: 24px;
    right: 24px;
    padding: 16px 24px;
    background: ${t==="success"?"#2d4a3e":t==="error"?"#c75b39":"#1a2a3a"};
    color: white;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideInRight 0.3s ease;
    max-width: 400px;
    font-size: 0.95rem;
    line-height: 1.5;
  `,document.body.appendChild(n),!document.getElementById("notification-styles")){const o=document.createElement("style");o.id="notification-styles",o.textContent=`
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
    `,document.head.appendChild(o)}setTimeout(()=>{n.style.animation="slideOutRight 0.3s ease forwards",setTimeout(()=>n.remove(),300)},5e3)}
