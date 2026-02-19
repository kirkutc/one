// Текст заголовков и описаний вынесен в переменные
const HERO_TITLE = "SonicWave X1 — умная колонка для тех, кто живёт в будущем";
const HERO_SUBTITLE =
  "Ответьте на несколько вопросов за 2 минуты — подберём персональную конфигурацию звука и предложим специальную цену только для вас.";

const OFFER_TITLE = "Ваш идеальный звук — уже настроен";
const OFFER_DESCRIPTION =
  "По вашим ответам мы подготовили персональную комплектацию SonicWave X1 с адаптивным эквалайзером и умным микрофонным массивом. Оставьте контакты, чтобы закрепить промо-цену и получить консультацию по настройке дома.";

const SECTIONS = {
  hero: document.getElementById("hero"),
  analysis: document.getElementById("analysis"),
  offer: document.getElementById("offer"),
};

function setInitialTextContent() {
  const heroTitleEl = document.querySelector(".hero__title");
  const heroSubtitleEl = document.querySelector(".hero__subtitle");
  const offerTitleEl = document.querySelector(".offer__title");
  const offerDescEl = document.querySelector(".offer__description");

  if (heroTitleEl) heroTitleEl.textContent = HERO_TITLE;
  if (heroSubtitleEl) heroSubtitleEl.textContent = HERO_SUBTITLE;
  if (offerTitleEl) offerTitleEl.textContent = OFFER_TITLE;
  if (offerDescEl) offerDescEl.textContent = OFFER_DESCRIPTION;
}

function activateSection(key) {
  Object.entries(SECTIONS).forEach(([k, section]) => {
    if (!section) return;
    const activeClass = `${k}--active`;
    if (k === key) {
      section.classList.add(activeClass);
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      section.classList.remove(activeClass);
    }
  });
}

function initSmoothScrollButtons() {
  document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-scroll-target");
      if (!target) return;
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setInitialTextContent();
  initSmoothScrollButtons();
});

