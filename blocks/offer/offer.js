const COUNTRY_PRESETS = [
  { code: "RU", name: "Россия", dial: "+7", flag: "🇷🇺" },
  { code: "UA", name: "Украина", dial: "+380", flag: "🇺🇦" },
  { code: "BY", name: "Беларусь", dial: "+375", flag: "🇧🇾" },
  { code: "KZ", name: "Казахстан", dial: "+7", flag: "🇰🇿" },
  { code: "GE", name: "Грузия", dial: "+995", flag: "🇬🇪" },
  { code: "AM", name: "Армения", dial: "+374", flag: "🇦🇲" },
  { code: "KG", name: "Киргизия", dial: "+996", flag: "🇰🇬" },
];

function guessCountryByTimeZone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Moscow")) return "RU";
    if (tz.includes("Kyiv") || tz.includes("Kiev")) return "UA";
    if (tz.includes("Minsk")) return "BY";
    if (tz.includes("Almaty") || tz.includes("Astana")) return "KZ";
    if (tz.includes("Tbilisi")) return "GE";
    if (tz.includes("Yerevan")) return "AM";
    if (tz.includes("Bishkek")) return "KG";
  } catch (e) {
    // ignore
  }
  return "RU";
}

function setCountryUI(countryCode) {
  const preset =
    COUNTRY_PRESETS.find((c) => c.code === countryCode) || COUNTRY_PRESETS[0];
  const flagEl = document.getElementById("country-flag");
  const codeEl = document.getElementById("country-code");
  if (flagEl) flagEl.textContent = preset.flag;
  if (codeEl) codeEl.textContent = preset.dial;
}

function buildCountryList() {
  const list = document.getElementById("country-list");
  if (!list) return;

  list.innerHTML = "";

  COUNTRY_PRESETS.forEach((c) => {
    const li = document.createElement("li");
    li.className = "offer__country-item";
    li.dataset.countryCode = c.code;

    const main = document.createElement("div");
    main.className = "offer__country-item-main";

    const flag = document.createElement("span");
    flag.textContent = c.flag;

    const label = document.createElement("span");
    label.textContent = c.name;

    const dial = document.createElement("span");
    dial.textContent = c.dial;

    main.appendChild(flag);
    main.appendChild(label);

    li.appendChild(main);
    li.appendChild(dial);

    list.appendChild(li);
  });
}

function initCountrySelector() {
  const button = document.getElementById("country-selector");
  const list = document.getElementById("country-list");
  const phoneInput = document.querySelector(".offer__input--phone");
  if (!button || !list || !phoneInput) return;

  buildCountryList();
  setCountryUI(guessCountryByTimeZone());

  function closeList() {
    list.classList.remove("offer__country-list--open");
    button.setAttribute("aria-expanded", "false");
  }

  button.addEventListener("click", () => {
    const isOpen = list.classList.contains("offer__country-list--open");
    if (isOpen) {
      closeList();
    } else {
      list.classList.add("offer__country-list--open");
      button.setAttribute("aria-expanded", "true");
    }
  });

  list.addEventListener("click", (event) => {
    const target = event.target.closest(".offer__country-item");
    if (!target) return;
    const code = target.dataset.countryCode;
    if (!code) return;
    setCountryUI(code);
    closeList();
    phoneInput.focus();
  });

  document.addEventListener("click", (event) => {
    if (
      !button.contains(event.target) &&
      !list.contains(event.target)
    ) {
      closeList();
    }
  });
}

function initOrderForm() {
  const form = document.getElementById("order-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const payload = {
      fullName: data.get("fullName"),
      phone: data.get("phone"),
      email: data.get("email"),
      countryCode: document.getElementById("country-code")?.textContent || "",
    };

    console.log("Order payload:", payload);

    form.reset();

    const toast = document.createElement("div");
    toast.textContent = "Заявка отправлена! Мы свяжемся с вами в ближайшее время.";
    toast.style.position = "fixed";
    toast.style.left = "50%";
    toast.style.bottom = "20px";
    toast.style.transform = "translateX(-50%)";
    toast.style.padding = "10px 16px";
    toast.style.borderRadius = "999px";
    toast.style.background = "rgba(22, 163, 74, 0.95)";
    toast.style.color = "#ecfdf5";
    toast.style.fontSize = "13px";
    toast.style.zIndex = "9999";
    toast.style.boxShadow = "0 16px 40px rgba(22, 163, 74, 0.75)";

    document.body.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCountrySelector();
  initOrderForm();
});

