
"use strict";

const DB_KEY = "open_kyrgyzstan_catalog_v2";

let lang = localStorage.getItem("siteLanguage") === "en" ? "en" : "ru";
let activeKind = "";

/* ================= ПЕРЕВОДЫ ================= */

const tr = {
  ru: {
    allCategories: "Все категории",
    allRegions: "Весь Кыргызстан",
    found: "Найдено",
    place: "Достопримечательность",
    business: "Компания / услуга",
    recommended: "✦ РЕКОМЕНДУЕМ",
    visitInfo: "Информация о посещении",
    verified: "✓ Проверено",
    notVerified: "Информация уточняется",
    details: "Подробнее →",
    whatsapp: "WhatsApp ↗",
    contact: "Связаться через WhatsApp ↗",
    partnerContacts: "Контакты партнёра будут добавлены после согласования.",
    website: "Сайт / соцсети ↗",
    noResults: "Ничего не найдено. Попробуй изменить фильтры.",
    objects: "объектов в каталоге · Смотреть →",
    total: "Всего объектов",
    places: "Места",
    companies: "Компании",
    premium: "Premium",
    placeType: "Место",
    companyType: "Компания",
    verifiedStatus: "Проверено",
    unverifiedStatus: "Не проверено",
    edit: "Изменить",
    removePremium: "Убрать Premium",
    addPremium: "В Premium",
    removeVerification: "Снять проверку",
    verify: "Подтвердить",
    delete: "Удалить",
    deleteConfirm: "Удалить этот объект из каталога?",
    deleted: "Объект удалён.",
    updated: "Карточка обновлена.",
    added: "Объект добавлен в каталог.",
    wrongPassword: "Неверный пароль.",
    passwordPrompt: "Демо-пароль администратора (для теста: kg2026)",
    editTitle: "Редактировать объект",
    addTitle: "Добавить объект",
    requiredName: "Укажи название объекта.",
    requiredDescription: "Добавь описание объекта.",
    invalidImage: "Ссылка на фотографию должна начинаться с http:// или https://.",
    invalidWebsite: "Ссылка на сайт должна начинаться с http:// или https://.",
    englishName: "Название на английском",
    englishDescription: "Описание на английском",
    englishHint: "Необязательно, но желательно для иностранных туристов.",
    saveError: "Не удалось сохранить данные в браузере.",
    kind: "Тип объекта",
    name: "Название",
    category: "Категория",
    region: "Регион",
    city: "Город / населённый пункт",
    image: "Ссылка на фотографию",
    description: "Описание",
    price: "Цена от (сом)",
    phone: "WhatsApp / телефон",
    websiteField: "Сайт / Instagram",
    premiumField: "Продвигать как рекомендуемый объект (Premium)",
    verifiedField: "Информация проверена / партнёрство согласовано",
    naturalPlace: "Достопримечательность / природное место",
    commercial: "Коммерческая компания / услуга",
    noDescription: "Описание пока не добавлено."
  },

  en: {
    allCategories: "All categories",
    allRegions: "All Kyrgyzstan",
    found: "Found",
    place: "Attraction",
    business: "Business / service",
    recommended: "✦ RECOMMENDED",
    visitInfo: "Visitor information",
    verified: "✓ Verified",
    notVerified: "Details to be confirmed",
    details: "More details →",
    whatsapp: "WhatsApp ↗",
    contact: "Contact via WhatsApp ↗",
    partnerContacts: "Partner contact details will be added after approval.",
    website: "Website / social media ↗",
    noResults: "Nothing found. Try changing the filters.",
    objects: "items in the catalog · Explore →",
    total: "Total items",
    places: "Places",
    companies: "Businesses",
    premium: "Premium",
    placeType: "Place",
    companyType: "Business",
    verifiedStatus: "Verified",
    unverifiedStatus: "Not verified",
    edit: "Edit",
    removePremium: "Remove Premium",
    addPremium: "Add Premium",
    removeVerification: "Remove verification",
    verify: "Verify",
    delete: "Delete",
    deleteConfirm: "Delete this item from the catalog?",
    deleted: "Item deleted.",
    updated: "Item updated.",
    added: "Item added to the catalog.",
    wrongPassword: "Incorrect password.",
    passwordPrompt: "Demo administrator password (test: kg2026)",
    editTitle: "Edit item",
    addTitle: "Add item",
    requiredName: "Please enter the item name.",
    requiredDescription: "Please add an item description.",
    invalidImage: "The photo link must start with http:// or https://.",
    invalidWebsite: "The website link must start with http:// or https://.",
    englishName: "Name in English",
    englishDescription: "Description in English",
    englishHint: "Optional, but recommended for international visitors.",
    saveError: "Could not save data in this browser.",
    kind: "Item type",
    name: "Name",
    category: "Category",
    region: "Region",
    city: "City / settlement",
    image: "Photo URL",
    description: "Description",
    price: "Price from (KGS)",
    phone: "WhatsApp / phone",
    websiteField: "Website / Instagram",
    premiumField: "Promote as a recommended item (Premium)",
    verifiedField: "Information verified / partnership approved",
    naturalPlace: "Attraction / natural place",
    commercial: "Business / service",
    noDescription: "Description has not been added yet."
  }
};

const t = key => tr[lang][key] || tr.ru[key] || key;


/* ================= КАТЕГОРИИ И РЕГИОНЫ ================= */

const categoryEN = {
  "Горнолыжные курорты": "Ski resorts",
  "Озёра и пляжи": "Lakes and beaches",
  "Горы и ущелья": "Mountains and gorges",
  "Каньоны и достопримечательности": "Canyons and attractions",
  "Отели и гостевые дома": "Hotels and guesthouses",
  "Базы отдыха": "Holiday resorts",
  "Экскурсии и гиды": "Tours and guides",
  "Активный отдых": "Outdoor activities",
  "Рестораны и кафе": "Restaurants and cafés",
  "Транспорт и трансфер": "Transport and transfers"
};

const regionEN = {
  "Бишкек": "Bishkek",
  "Чуйская область": "Chuy Region",
  "Иссык-Кульская область": "Issyk-Kul Region",
  "Нарынская область": "Naryn Region",
  "Ошская область": "Osh Region",
  "Джалал-Абадская область": "Jalal-Abad Region",
  "Таласская область": "Talas Region",
  "Баткенская область": "Batken Region"
};

const categoryLabel = value =>
  lang === "en" ? (categoryEN[value] || value) : value;

const regionLabel = value =>
  lang === "en" ? (regionEN[value] || value) : value;


/* ================= ИЗОБРАЖЕНИЯ КАТЕГОРИЙ ================= */

const categoryImages = {
  "Горнолыжные курорты":
    "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=700&q=80",

  "Озёра и пляжи":
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=80",

  "Горы и ущелья":
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",

  "Каньоны и достопримечательности":
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=80",

  "Отели и гостевые дома":
    "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=700&q=80",

  "Базы отдыха":
    "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=700&q=80",

  "Экскурсии и гиды":
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=80",

  "Активный отдых":
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",

  "Рестораны и кафе":
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80",

  "Транспорт и трансфер":
    "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=700&q=80"
};

const categories = Object.keys(categoryImages);
const regions = Object.keys(regionEN);


/* ================= ДЕМО-КАРТОЧКИ ================= */

const seedData = [
  {
    id: "p1",
    kind: "place",
    name: "Озеро Иссык-Куль",
    nameEn: "Issyk-Kul Lake",
    category: "Озёра и пляжи",
    region: "Иссык-Кульская область",
    city: "Чолпон-Ата",
    description: "Одно из крупнейших высокогорных озёр мира. Пляжный отдых, прогулки, горные виды и курортные посёлки.",
    descriptionEn: "One of the world's largest high-mountain lakes. Enjoy beaches, walks, mountain views and resort towns.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",
    price: "",
    phone: "",
    website: "",
    premium: true,
    verified: true
  },
  {
    id: "p2",
    kind: "place",
    name: "Национальный парк Ала-Арча",
    nameEn: "Ala-Archa National Park",
    category: "Горы и ущелья",
    region: "Чуйская область",
    city: "Недалеко от Бишкека",
    description: "Горные маршруты, реки, хвойные леса и виды на вершины Кыргызского хребта. Перед походом проверь погоду и состояние маршрута.",
    descriptionEn: "Mountain trails, rivers, coniferous forests and views of the Kyrgyz Range. Check the weather and trail conditions before hiking.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    price: "",
    phone: "",
    website: "",
    premium: false,
    verified: true
  },
  {
    id: "p3",
    kind: "place",
    name: "Озеро Сон-Куль",
    nameEn: "Song-Kul Lake",
    category: "Озёра и пляжи",
    region: "Нарынская область",
    city: "Сон-Куль",
    description: "Высокогорное озеро, летние жайлоо, юрты, кони и кочевая культура. Доступность зависит от сезона и состояния дорог.",
    descriptionEn: "A high-mountain lake surrounded by summer pastures, yurts, horses and nomadic culture. Access depends on the season and road conditions.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
    price: "",
    phone: "",
    website: "",
    premium: false,
    verified: true
  },
  {
    id: "p4",
    kind: "place",
    name: "Каньон Сказка",
    nameEn: "Fairy Tale Canyon",
    category: "Каньоны и достопримечательности",
    region: "Иссык-Кульская область",
    city: "Южный берег Иссык-Куля",
    description: "Необычные красные и золотистые скальные формы. Популярное место для прогулок и фотографий.",
    descriptionEn: "Unusual red and golden rock formations. A popular place for walks and photography.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",
    price: "",
    phone: "",
    website: "",
    premium: false,
    verified: true
  },
  {
    id: "b1",
    kind: "business",
    name: "Горнолыжный курорт Каракол",
    nameEn: "Karakol Ski Resort",
    category: "Горнолыжные курорты",
    region: "Иссык-Кульская область",
    city: "Каракол",
    description: "Демонстрационная карточка курорта. Точные цены, состояние трасс, режим подъёмников и контакты нужно согласовать с представителем курорта.",
    descriptionEn: "Demo resort listing. Prices, slope conditions, lift schedules and contact details must be confirmed with the resort.",
    image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1000&q=85",
    price: "Уточняйте у курорта",
    phone: "",
    website: "",
    premium: true,
    verified: false
  },
  {
    id: "b2",
    kind: "business",
    name: "Юрточный лагерь Сон-Куль",
    nameEn: "Song-Kul Yurt Camp",
    category: "Базы отдыха",
    region: "Нарынская область",
    city: "Сон-Куль",
    description: "Пример коммерческой карточки. Размещение, питание, конные прогулки и сезон работы добавляются после согласования с владельцем.",
    descriptionEn: "Example business listing. Accommodation, meals, horse riding and operating season must be added after approval by the owner.",
    image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1000&q=85",
    price: "Уточняйте у владельца",
    phone: "",
    website: "",
    premium: false,
    verified: false
  },
  {
    id: "b3",
    kind: "business",
    name: "Гостевой дом у озера",
    nameEn: "Guesthouse by the Lake",
    category: "Отели и гостевые дома",
    region: "Иссык-Кульская область",
    city: "Бостери",
    description: "Демонстрационная карточка размещения. Добавьте реальные фотографии, удобства, сезонные цены и телефон после получения разрешения владельца.",
    descriptionEn: "Demo accommodation listing. Add real photos, amenities, seasonal prices and a phone number after receiving the owner's permission.",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",
    price: "Уточняйте у владельца",
    phone: "",
    website: "",
    premium: false,
    verified: false
  }
];


/* ================= ДАННЫЕ И ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ================= */

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function safeUrl(value = "") {
  try {
    const url = new URL(String(value).trim());
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function readData() {
  try {
    const raw = localStorage.getItem(DB_KEY);

    if (raw) {
      const parsed = JSON.parse(raw);

      if (Array.isArray(parsed)) {
        return parsed.map(item => {
          const defaults = seedData.find(seed => seed.id === item.id);
          return defaults ? { ...defaults, ...item } : item;
        });
      }
    }
  } catch (error) {
    console.warn("Не удалось прочитать каталог:", error);
  }

  try {
    localStorage.setItem(DB_KEY, JSON.stringify(seedData));
  } catch (error) {
    console.warn("Не удалось создать каталог:", error);
  }

  return seedData.map(item => ({ ...item }));
}

function writeData(data) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Не удалось сохранить каталог:", error);
    toast(t("saveError"));
    return false;
  }
}

function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    el.classList.remove("show");
  }, 3000);
}

function openModal(id) {
  document.getElementById(id)?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id)?.classList.add("hidden");

  if (![...document.querySelectorAll(".backdrop")]
    .some(element => !element.classList.contains("hidden"))) {
    document.body.style.overflow = "";
  }
}

function nameOf(item) {
  return lang === "en" && item.nameEn?.trim()
    ? item.nameEn.trim()
    : item.name;
}

function descriptionOf(item) {
  return lang === "en" && item.descriptionEn?.trim()
    ? item.descriptionEn.trim()
    : (item.description || t("noDescription"));
}

function phoneDigits(phone = "") {
  return String(phone).replace(/\D/g, "");
}

function waLink(phone, message) {
  const digits = phoneDigits(phone);

  return digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : "";
}


/* ================= ПЕРЕВОД ФОРМЫ АДМИНКИ ================= */

function ensureEnglishFields() {
  const form = document.getElementById("itemForm");
  if (!form) return;

  if (!form.elements.namedItem("nameEn")) {
    const label = document.createElement("label");
    label.className = "full";

    label.innerHTML = `
      <span>${t("englishName")}</span>
      <input name="nameEn" maxlength="160"
        placeholder="${esc(t("englishHint"))}">
    `;

    form.elements.namedItem("name").closest("label").after(label);
  }

  if (!form.elements.namedItem("descriptionEn")) {
    const label = document.createElement("label");
    label.className = "full";

    label.innerHTML = `
      <span>${t("englishDescription")}</span>
      <textarea name="descriptionEn" rows="4" maxlength="3000"
        placeholder="${esc(t("englishHint"))}"></textarea>
    `;

    form.elements.namedItem("description").closest("label").after(label);
  }
}

function translateForm() {
  const form = document.getElementById("itemForm");
  if (!form) return;

  ensureEnglishFields();

  const labels = {
    kind: "kind",
    name: "name",
    category: "category",
    region: "region",
    city: "city",
    image: "image",
    description: "description",
    price: "price",
    phone: "phone",
    website: "websiteField"
  };

  Object.entries(labels).forEach(([fieldName, key]) => {
    const field = form.elements.namedItem(fieldName);
    const span = field?.closest("label")?.querySelector("span");

    if (span) span.textContent = t(key);
  });

  const kind = form.elements.namedItem("kind");

  if (kind) {
    kind.options[0].textContent = t("naturalPlace");
    kind.options[1].textContent = t("commercial");
  }

  const category = form.elements.namedItem("category");

  if (category) {
    [...category.options].forEach(option => {
      option.textContent = categoryLabel(option.value);
    });
  }

  const region = form.elements.namedItem("region");

  if (region) {
    [...region.options].forEach(option => {
      option.textContent = regionLabel(option.value);
    });
  }

  const premium = form.elements.namedItem("premium")?.closest("label");
  const verified = form.elements.namedItem("verified")?.closest("label");

  if (premium) premium.lastChild.textContent = ` ${t("premiumField")}`;
  if (verified) verified.lastChild.textContent = ` ${t("verifiedField")}`;

  form.querySelectorAll("label").forEach(label => {
    if (label.querySelector("[name='nameEn']")) {
      label.querySelector("span").textContent = t("englishName");
    }

    if (label.querySelector("[name='descriptionEn']")) {
      label.querySelector("span").textContent = t("englishDescription");
    }
  });
}


/* ================= ФИЛЬТРЫ ================= */

function setupFilters() {
  const categorySelect = document.getElementById("filterCategory");
  const regionSelect = document.getElementById("filterRegion");

  if (!categorySelect || !regionSelect) return;

  const oldCategory = categorySelect.value;
  const oldRegion = regionSelect.value;

  categorySelect.innerHTML =
    `<option value="">${t("allCategories")}</option>` +
    categories.map(category =>
      `<option value="${esc(category)}">${esc(categoryLabel(category))}</option>`
    ).join("");

  regionSelect.innerHTML =
    `<option value="">${t("allRegions")}</option>` +
    regions.map(region =>
      `<option value="${esc(region)}">${esc(regionLabel(region))}</option>`
    ).join("");

  categorySelect.value = oldCategory;
  regionSelect.value = oldRegion;
}


/* ================= КАТЕГОРИИ НА ГЛАВНОЙ ================= */

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;

  const data = readData();

  grid.innerHTML = categories.map(category => {
    const count = data.filter(item => item.category === category).length;

    return `
      <article class="category-card" data-category="${esc(category)}">

        <img
          src="${esc(categoryImages[category])}"
          alt="${esc(categoryLabel(category))}"
          loading="lazy"
        >

        <div class="category-info">
          <h3>${esc(categoryLabel(category))}</h3>
          <span>${count} ${esc(t("objects"))}</span>
        </div>

      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-category]").forEach(card => {
    card.addEventListener("click", () => {
      document.getElementById("filterCategory").value =
        card.dataset.category;

      renderCards();

      document.getElementById("places")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  });
}


/* ================= ПОИСК И КАРТОЧКИ ================= */

function renderCards() {
  const query = document.getElementById("search")
    .value.trim().toLocaleLowerCase();

  const category = document.getElementById("filterCategory").value;
  const region = document.getElementById("filterRegion").value;

  let data = readData().filter(item => {
    const searchable = [
      item.name,
      item.nameEn,
      item.category,
      categoryEN[item.category],
      item.region,
      regionEN[item.region],
      item.city,
      item.description,
      item.descriptionEn
    ].join(" ").toLocaleLowerCase();

    return (
      (!query || searchable.includes(query)) &&
      (!category || item.category === category) &&
      (!region || item.region === region)
    );
  });

  if (activeKind === "place") {
    data = data.filter(item => item.kind === "place");
  }

  if (activeKind === "business") {
    data = data.filter(item => item.kind === "business");
  }

  if (activeKind === "premium") {
    data = data.filter(item => item.premium);
  }

  data.sort((a, b) =>
    Number(Boolean(b.premium)) - Number(Boolean(a.premium))
  );

  document.getElementById("resultCount").textContent =
    `${t("found")}: ${data.length}`;

  const empty = document.getElementById("empty");

  empty.textContent = t("noResults");
  empty.classList.toggle("hidden", data.length > 0);

  document.getElementById("cards").innerHTML = data.map(item => {
    const title = nameOf(item);
    const photo = safeUrl(item.image);

    const image = photo
      ? `<img src="${esc(photo)}" alt="${esc(title)}"
          loading="lazy" onerror="this.style.display='none'">`
      : "";

    const type = item.kind === "place"
      ? t("place")
      : t("business");

    const badge = item.premium
      ? `<span class="label">${esc(t("recommended"))}</span>`
      : `<span class="label place">${esc(type)}</span>`;

    const price = item.price
      ? esc(item.price)
      : t("visitInfo");

    const status = item.verified
      ? t("verified")
      : t("notVerified");

    const message = lang === "en"
      ? "Hello! I found you on the Discover Kyrgyzstan website. I would like to know more."
      : "Здравствуйте! Нашёл вас на сайте Открой Кыргызстан. Хотел(а) бы узнать подробности.";

    const wa = item.kind === "business"
      ? waLink(item.phone, message)
      : "";

    const contact = wa
      ? `<a class="btn whatsapp" href="${esc(wa)}"
          target="_blank" rel="noopener">${esc(t("whatsapp"))}</a>`
      : "";

    return `
      <article class="card">

        <div class="card-photo">
          ${image}
          ${badge}
        </div>

        <div class="card-content">

          <div class="card-cat">
            ${esc(categoryLabel(item.category))}
          </div>

          <h3>${esc(title)}</h3>

          <div class="card-location">
            ⌖ ${esc(item.city || regionLabel(item.region))}
            · ${esc(regionLabel(item.region))}
          </div>

          <p>${esc(descriptionOf(item))}</p>

          <div class="card-bottom">
            <span class="price">${price}</span>
            <span>${esc(status)}</span>
          </div>

          <div class="card-actions">

            <button class="btn btn-green" data-detail="${esc(item.id)}">
              ${esc(t("details"))}
            </button>

            ${contact}

          </div>

        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll("[data-detail]").forEach(button => {
    button.addEventListener("click", () => {
      showDetail(button.dataset.detail);
    });
  });
}


/* ================= ПОДРОБНАЯ КАРТОЧКА ================= */

function showDetail(id) {
  const item = readData().find(entry => entry.id === id);
  if (!item) return;

  const photo = safeUrl(item.image);
  const website = safeUrl(item.website);

  const status = item.verified
    ? t("verified")
    : t("notVerified");

  const message = lang === "en"
    ? "Hello! I found you on the Discover Kyrgyzstan website."
    : "Здравствуйте! Нашёл вас на сайте Открой Кыргызстан.";

  const wa = item.kind === "business"
    ? waLink(item.phone, message)
    : "";

  const contact = wa
    ? `<a class="btn whatsapp" href="${esc(wa)}"
        target="_blank" rel="noopener">${esc(t("contact"))}</a>`
    : item.kind === "business"
      ? `<p class="muted">${esc(t("partnerContacts"))}</p>`
      : "";

  document.getElementById("detailContent").innerHTML = `

    <span class="eyebrow green">
      ${esc(categoryLabel(item.category))}
    </span>

    <h2>${esc(nameOf(item))}</h2>

    ${photo
      ? `<img class="modal-photo" src="${esc(photo)}"
          alt="${esc(nameOf(item))}">`
      : ""
    }

    <div class="detail-meta">
      <span>⌖ ${esc(item.city || regionLabel(item.region))}</span>
      <span>${esc(regionLabel(item.region))}</span>
      <span>${esc(status)}</span>
    </div>

    <p class="modal-desc">${esc(descriptionOf(item))}</p>

    ${item.price ? `<p><strong>${esc(item.price)}</strong></p>` : ""}

    ${website
      ? `<p><a class="text-link" href="${esc(website)}"
          target="_blank" rel="noopener">${esc(t("website"))}</a></p>`
      : ""
    }

    ${contact}

  `;

  openModal("detailModal");
}


/* ================= АДМИН-ПАНЕЛЬ ================= */

function renderAdmin() {
  const data = readData();

  document.getElementById("stats").innerHTML = `

    <div class="stat">
      <strong>${data.length}</strong>
      ${esc(t("total"))}
    </div>

    <div class="stat">
      <strong>${data.filter(x => x.kind === "place").length}</strong>
      ${esc(t("places"))}
    </div>

    <div class="stat">
      <strong>${data.filter(x => x.kind === "business").length}</strong>
      ${esc(t("companies"))}
    </div>

    <div class="stat">
      <strong>${data.filter(x => x.premium).length}</strong>
      ${esc(t("premium"))}
    </div>

  `;

  document.getElementById("adminList").innerHTML = data.map(item => `

    <div class="admin-row">

      <div>
        <strong>
          ${esc(nameOf(item))} ${item.premium ? "✦" : ""}
        </strong>

        <small>
          ${esc(categoryLabel(item.category))}
          · ${esc(regionLabel(item.region))}
          · ${item.kind === "place" ? t("placeType") : t("companyType")}
          · ${item.verified ? t("verifiedStatus") : t("unverifiedStatus")}
        </small>
      </div>

      <div class="admin-actions">

        <button data-edit="${esc(item.id)}">
          ${esc(t("edit"))}
        </button>

        <button data-premium="${esc(item.id)}">
          ${esc(item.premium ? t("removePremium") : t("addPremium"))}
        </button>

        <button data-verify="${esc(item.id)}">
          ${esc(item.verified ? t("removeVerification") : t("verify"))}
        </button>

        <button class="delete" data-delete="${esc(item.id)}">
          ${esc(t("delete"))}
        </button>

      </div>

    </div>

  `).join("");

  document.querySelectorAll("[data-edit]").forEach(button => {
    button.addEventListener("click", () => {
      editItem(button.dataset.edit);
    });
  });

  document.querySelectorAll("[data-premium]").forEach(button => {
    button.addEventListener("click", () => {
      const item = data.find(x => x.id === button.dataset.premium);
      if (item) updateItem(item.id, { premium: !item.premium });
    });
  });

  document.querySelectorAll("[data-verify]").forEach(button => {
    button.addEventListener("click", () => {
      const item = data.find(x => x.id === button.dataset.verify);
      if (item) updateItem(item.id, { verified: !item.verified });
    });
  });

  document.querySelectorAll("[data-delete]").forEach(button => {
    button.addEventListener("click", () => {
      deleteItem(button.dataset.delete);
    });
  });
}


/* ================= РЕДАКТИРОВАНИЕ И УДАЛЕНИЕ ================= */

function updateItem(id, changes) {
  const data = readData().map(item =>
    item.id === id ? { ...item, ...changes } : item
  );

  if (!writeData(data)) return;

  renderAdmin();
  renderCards();
  renderCategories();
}

function deleteItem(id) {
  if (!confirm(t("deleteConfirm"))) return;

  if (!writeData(readData().filter(item => item.id !== id))) return;

  renderAdmin();
  renderCards();
  renderCategories();

  toast(t("deleted"));
}

function editItem(id) {
  const item = readData().find(entry => entry.id === id);
  if (!item) return;

  const form = document.getElementById("itemForm");

  form.reset();
  ensureEnglishFields();

  Object.entries(item).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (!field) return;

    if (field.type === "checkbox") {
      field.checked = Boolean(value);
    } else {
      field.value = value ?? "";
    }
  });

  document.getElementById("formTitle").textContent = t("editTitle");

  closeModal("adminModal");
  openModal("editModal");
}

function newItem() {
  const form = document.getElementById("itemForm");

  form.reset();
  ensureEnglishFields();

  form.elements.namedItem("id").value = "";

  document.getElementById("formTitle").textContent = t("addTitle");

  closeModal("adminModal");
  openModal("editModal");
}


/* ================= СОХРАНЕНИЕ ФОРМЫ ================= */

function fieldValue(form, name) {
  return String(form.elements.namedItem(name)?.value || "").trim();
}

document.getElementById("itemForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;

  const name = fieldValue(form, "name");
  const description = fieldValue(form, "description");
  const image = fieldValue(form, "image");
  const website = fieldValue(form, "website");

  if (!name) {
    toast(t("requiredName"));
    return;
  }

  if (!description) {
    toast(t("requiredDescription"));
    return;
  }

  if (image && !safeUrl(image)) {
    toast(t("invalidImage"));
    return;
  }

  if (website && !safeUrl(website)) {
    toast(t("invalidWebsite"));
    return;
  }

  const id = fieldValue(form, "id") || `item-${Date.now()}`;

  const item = {
    id,
    kind: fieldValue(form, "kind"),
    name,
    nameEn: fieldValue(form, "nameEn"),
    category: fieldValue(form, "category"),
    region: fieldValue(form, "region"),
    city: fieldValue(form, "city"),
    image,
    description,
    descriptionEn: fieldValue(form, "descriptionEn"),
    price: fieldValue(form, "price"),
    phone: fieldValue(form, "phone"),
    website,
    premium: form.elements.namedItem("premium").checked,
    verified: form.elements.namedItem("verified").checked
  };

  const data = readData();
  const index = data.findIndex(entry => entry.id === id);

  if (index >= 0) {
    data[index] = item;
  } else {
    data.unshift(item);
  }

  if (!writeData(data)) return;

  closeModal("editModal");

  renderCards();
  renderCategories();
  renderAdmin();

  toast(index >= 0 ? t("updated") : t("added"));
});


/* ================= ВХОД АДМИНИСТРАТОРА ================= */

document.getElementById("adminLogin").addEventListener("click", () => {

  // Только для локального прототипа!
  // Перед публикацией нужна серверная авторизация.

  const password = prompt(t("passwordPrompt"));

  if (password === "kg2026") {
    renderAdmin();
    openModal("adminModal");
  } else if (password !== null) {
    toast(t("wrongPassword"));
  }

});


/* ================= СОБЫТИЯ И КНОПКИ ================= */

document.getElementById("addNew").addEventListener("click", newItem);

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });
});

document.querySelectorAll(".backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) {
      closeModal(backdrop.id);
    }
  });
});

document.getElementById("searchButton").addEventListener("click", renderCards);
document.getElementById("search").addEventListener("input", renderCards);
document.getElementById("filterCategory").addEventListener("change", renderCards);
document.getElementById("filterRegion").addEventListener("change", renderCards);

document.getElementById("quickFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-kind]");
  if (!button) return;

  activeKind = button.dataset.kind;

  document.querySelectorAll("#quickFilters [data-kind]").forEach(element => {
    element.classList.toggle("active", element === button);
  });

  renderCards();
});

// Закрытие модальных окон клавишей Escape.
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  const opened = [...document.querySelectorAll(".backdrop")]
    .filter(element => !element.classList.contains("hidden"));

  if (opened.length) {
    closeModal(opened[opened.length - 1].id);
  }
});


/* ================= СМЕНА ЯЗЫКА ================= */

window.addEventListener("languagechange", event => {

  lang = event.detail?.language === "en" ? "en" : "ru";

  localStorage.setItem("siteLanguage", lang);

  setupFilters();
  translateForm();

  renderCategories();
  renderCards();

  const adminModal = document.getElementById("adminModal");

  if (!adminModal.classList.contains("hidden")) {
    renderAdmin();
  }

  const detailModal = document.getElementById("detailModal");

  if (!detailModal.classList.contains("hidden")) {
    const title = document.querySelector("#detailContent h2")?.textContent;

    const item = readData().find(entry =>
      entry.name === title || entry.nameEn === title
    );

    if (item) showDetail(item.id);
  }

  const editModal = document.getElementById("editModal");

  if (!editModal.classList.contains("hidden")) {
    const id = document.getElementById("itemForm")
      .elements.namedItem("id").value;

    document.getElementById("formTitle").textContent =
      id ? t("editTitle") : t("addTitle");
  }

});


/* ================= ЗАПУСК САЙТА ================= */

function initApp() {

  lang = localStorage.getItem("siteLanguage") === "en"
    ? "en"
    : "ru";

  ensureEnglishFields();

  setupFilters();
  translateForm();

  renderCategories();
  renderCards();

}

initApp();
