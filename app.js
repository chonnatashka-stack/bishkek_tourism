// Открой Кыргызстан — каталог, карточки и локальная админ-панель.
// Важно: это frontend-прототип. Для публичного сайта понадобится серверная авторизация и база данных.

const DB_KEY = "open_kyrgyzstan_catalog_v2";

const seedData = [
  {id:"p1",kind:"place",name:"Озеро Иссык-Куль",category:"Озёра и пляжи",region:"Иссык-Кульская область",city:"Чолпон-Ата",description:"Одно из крупнейших высокогорных озёр мира. Пляжный отдых, прогулки, горные виды и курортные посёлки.",image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",price:"",phone:"",website:"",premium:true,verified:true},
  {id:"p2",kind:"place",name:"Национальный парк Ала-Арча",category:"Горы и ущелья",region:"Чуйская область",city:"Недалеко от Бишкека",description:"Горные маршруты, реки, хвойные леса и виды на вершины Кыргызского хребта. Перед походом проверь погоду и состояние маршрута.",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",price:"",phone:"",website:"",premium:false,verified:true},
  {id:"p3",kind:"place",name:"Озеро Сон-Куль",category:"Озёра и пляжи",region:"Нарынская область",city:"Сон-Куль",description:"Высокогорное озеро, летние жайлоо, юрты, кони и кочевая культура. Доступность зависит от сезона и состояния дорог.",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",price:"",phone:"",website:"",premium:false,verified:true},
  {id:"p4",kind:"place",name:"Каньон Сказка",category:"Каньоны и достопримечательности",region:"Иссык-Кульская область",city:"Южный берег Иссык-Куля",description:"Необычные красные и золотистые скальные формы. Популярное место для прогулок и фотографий.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",price:"",phone:"",website:"",premium:false,verified:true},
  {id:"b1",kind:"business",name:"Горнолыжный курорт Каракол",category:"Горнолыжные курорты",region:"Иссык-Кульская область",city:"Каракол",description:"Демонстрационная карточка курорта. Точные цены, состояние трасс, режим подъёмников и контакты нужно согласовать с представителем курорта.",image:"https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1000&q=85",price:"Уточняйте у курорта",phone:"",website:"",premium:true,verified:false},
  {id:"b2",kind:"business",name:"Юрточный лагерь Сон-Куль",category:"Базы отдыха",region:"Нарынская область",city:"Сон-Куль",description:"Пример коммерческой карточки. Размещение, питание, конные прогулки и сезон работы добавляются после согласования с владельцем.",image:"https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1000&q=85",price:"Уточняйте у владельца",phone:"",website:"",premium:false,verified:false},
  {id:"b3",kind:"business",name:"Гостевой дом у озера",category:"Отели и гостевые дома",region:"Иссык-Кульская область",city:"Бостери",description:"Демонстрационная карточка размещения. Добавьте реальные фотографии, удобства, сезонные цены и телефон после получения разрешения владельца.",image:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",price:"Уточняйте у владельца",phone:"",website:"",premium:false,verified:false}
];

const categoryImages = {
  "Горнолыжные курорты":"https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=700&q=80",
  "Озёра и пляжи":"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=80",
  "Горы и ущелья":"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80",
  "Каньоны и достопримечательности":"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=80",
  "Отели и гостевые дома":"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=700&q=80",
  "Базы отдыха":"https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=700&q=80",
  "Экскурсии и гиды":"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=80",
  "Активный отдых":"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",
  "Рестораны и кафе":"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80",
  "Транспорт и трансфер":"https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=700&q=80"
};

const categories = Object.keys(categoryImages);
const regions = ["Бишкек","Чуйская область","Иссык-Кульская область","Нарынская область","Ошская область","Джалал-Абадская область","Таласская область","Баткенская область"];
let activeKind = "";

function readData() {
  try {
    const saved = localStorage.getItem(DB_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.warn("Не удалось прочитать локальные данные", error);
  }
  localStorage.setItem(DB_KEY, JSON.stringify(seedData));
  return [...seedData];
}
function writeData(data) {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
}
function esc(value="") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(()=>el.classList.remove("show"),3200);
}
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
  document.body.style.overflow="hidden";
}
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
  document.body.style.overflow="";
}

function setupFilters() {
  const categorySelect = document.getElementById("filterCategory");
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
  const regionSelect = document.getElementById("filterRegion");
  regions.forEach(region => {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    regionSelect.appendChild(option);
  });
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  const counts = readData();
  grid.innerHTML = categories.map(cat => {
    const count = counts.filter(item=>item.category===cat).length;
    return `<article class="category-card" data-category="${esc(cat)}">
      <img src="${categoryImages[cat]}" alt="${esc(cat)}" loading="lazy">
      <div class="category-info"><h3>${esc(cat)}</h3><span>${count} объектов в каталоге · Смотреть →</span></div>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-category]").forEach(card=>card.addEventListener("click",()=>{
    document.getElementById("filterCategory").value=card.dataset.category;
    renderCards();
    document.getElementById("places").scrollIntoView({behavior:"smooth"});
  }));
}

function renderCards() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const cat = document.getElementById("filterCategory").value;
  const region = document.getElementById("filterRegion").value;
  let data = readData().filter(item=>{
    const text=[item.name,item.category,item.region,item.city,item.description].join(" ").toLowerCase();
    return (!q || text.includes(q)) && (!cat || item.category===cat) && (!region || item.region===region);
  });
  if (activeKind==="place") data=data.filter(x=>x.kind==="place");
  if (activeKind==="business") data=data.filter(x=>x.kind==="business");
  if (activeKind==="premium") data=data.filter(x=>x.premium);
  data.sort((a,b)=>Number(b.premium)-Number(a.premium));
  document.getElementById("resultCount").textContent=`Найдено: ${data.length}`;
  document.getElementById("empty").classList.toggle("hidden",data.length>0);
  document.getElementById("cards").innerHTML=data.map(item=>{
    const typeLabel=item.kind==="place"?"Достопримечательность":"Компания / услуга";
    const image=item.image?`<img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy" onerror="this.style.display='none'">`:"";
    const price=item.price?esc(item.price):"Информация о посещении";
    const contact=item.kind==="business" && item.phone
      ? `<a class="btn whatsapp" href="https://wa.me/${item.phone.replace(/\D/g,"")}?text=${encodeURIComponent("Здравствуйте! Нашёл вас на сайте Открой Кыргызстан. Хотел(а) бы узнать подробности.")}" target="_blank" rel="noopener">WhatsApp ↗</a>`
      : "";
    return `<article class="card">
      <div class="card-photo">${image}${item.premium?'<span class="label">✦ РЕКОМЕНДУЕМ</span>':`<span class="label place">${typeLabel}</span>`}</div>
      <div class="card-content">
        <div class="card-cat">${esc(item.category)}</div>
        <h3>${esc(item.name)}</h3>
        <div class="card-location">⌖ ${esc(item.city||item.region)} · ${esc(item.region)}</div>
        <p>${esc(item.description)}</p>
        <div class="card-bottom"><span>${price}</span><span>${item.verified?"✓ Проверено":"Информация уточняется"}</span></div>
        <div class="card-actions"><button class="btn btn-green" data-detail="${esc(item.id)}">Подробнее →</button>${contact}</div>
      </div>
    </article>`;
  }).join("");
  document.querySelectorAll("[data-detail]").forEach(btn=>btn.addEventListener("click",()=>showDetail(btn.dataset.detail)));
}

function showDetail(id) {
  const item=readData().find(x=>x.id===id);
  if(!item)return;
  const contact=item.kind==="business" && item.phone
    ? `<a class="btn whatsapp" href="https://wa.me/${item.phone.replace(/\D/g,"")}" target="_blank" rel="noopener">Связаться через WhatsApp ↗</a>`
    : item.kind==="business" ? `<p class="muted">Контакты партнёра будут добавлены после согласования.</p>` : "";
  document.getElementById("detailContent").innerHTML=`
    <span class="eyebrow green">${esc(item.category)}</span>
    <h2>${esc(item.name)}</h2>
    ${item.image?`<img class="modal-photo" src="${esc(item.image)}" alt="${esc(item.name)}">`:""}
    <div class="detail-meta"><span>⌖ ${esc(item.city||item.region)}</span><span>${item.verified?"✓ Информация проверена":"Информация уточняется"}</span></div>
    <p class="modal-desc">${esc(item.description)}</p>
    ${item.price?`<p><strong>${esc(item.price)}</strong></p>`:""}
    ${item.website?`<p><a class="text-link" href="${esc(item.website)}" target="_blank" rel="noopener">Сайт / соцсети ↗</a></p>`:""}
    ${contact}`;
  openModal("detailModal");
}

function renderAdmin() {
  const data=readData();
  document.getElementById("stats").innerHTML=`
    <div class="stat"><strong>${data.length}</strong>Всего объектов</div>
    <div class="stat"><strong>${data.filter(x=>x.kind==="place").length}</strong>Места</div>
    <div class="stat"><strong>${data.filter(x=>x.kind==="business").length}</strong>Компании</div>
    <div class="stat"><strong>${data.filter(x=>x.premium).length}</strong>Premium</div>`;
  document.getElementById("adminList").innerHTML=data.map(item=>`
    <div class="admin-row">
      <div><strong>${esc(item.name)} ${item.premium?"✦":""}</strong><small>${esc(item.category)} · ${esc(item.region)} · ${item.kind==="place"?"Место":"Компания"} · ${item.verified?"Проверено":"Не проверено"}</small></div>
      <div class="admin-actions">
        <button data-edit="${esc(item.id)}">Изменить</button>
        <button data-premium="${esc(item.id)}">${item.premium?"Убрать Premium":"В Premium"}</button>
        <button data-verify="${esc(item.id)}">${item.verified?"Снять проверку":"Подтвердить"}</button>
        <button class="delete" data-delete="${esc(item.id)}">Удалить</button>
      </div>
    </div>`).join("");
  document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editItem(b.dataset.edit)));
  document.querySelectorAll("[data-premium]").forEach(b=>b.addEventListener("click",()=>updateItem(b.dataset.premium,{premium:!data.find(x=>x.id===b.dataset.premium).premium})));
  document.querySelectorAll("[data-verify]").forEach(b=>b.addEventListener("click",()=>{const x=data.find(x=>x.id===b.dataset.verify);updateItem(b.dataset.verify,{verified:!x.verified});}));
  document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>deleteItem(b.dataset.delete)));
}

function updateItem(id,changes) {
  writeData(readData().map(x=>x.id===id?{...x,...changes}:x));
  renderAdmin();renderCards();renderCategories();
}
function deleteItem(id) {
  if(!confirm("Удалить этот объект из каталога?"))return;
  writeData(readData().filter(x=>x.id!==id));
  renderAdmin();renderCards();renderCategories();toast("Объект удалён.");
}
function editItem(id) {
  const item=readData().find(x=>x.id===id);
  if(!item)return;
  const form=document.getElementById("itemForm");
  Object.entries(item).forEach(([key,value])=>{
    const field=form.elements.namedItem(key);
    if(!field)return;
    if(field.type==="checkbox")field.checked=Boolean(value);
    else field.value=value??"";
  });
  document.getElementById("formTitle").textContent="Редактировать объект";
  closeModal("adminModal");openModal("editModal");
}
function newItem() {
  document.getElementById("itemForm").reset();
  document.getElementById("itemForm").elements.namedItem("id").value="";
  document.getElementById("formTitle").textContent="Добавить объект";
  closeModal("adminModal");openModal("editModal");
}
document.getElementById("itemForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const raw=Object.fromEntries(new FormData(form).entries());
  const item={
    id:raw.id||"item-"+Date.now(),
    kind:raw.kind,
    name:raw.name.trim(),
    category:raw.category,
    region:raw.region,
    city:raw.city.trim(),
    image:raw.image.trim(),
    description:raw.description.trim(),
    price:raw.price.trim(),
    phone:raw.phone.trim(),
    website:raw.website.trim(),
    premium:form.elements.namedItem("premium").checked,
    verified:form.elements.namedItem("verified").checked
  };
  const data=readData();
  const index=data.findIndex(x=>x.id===item.id);
  if(index>=0)data[index]=item;else data.unshift(item);
  writeData(data);
  closeModal("editModal");
  renderCards();renderCategories();renderAdmin();
  toast(index>=0?"Карточка обновлена.":"Объект добавлен в каталог.");
});

document.getElementById("adminLogin").addEventListener("click",()=>{
  // ВНИМАНИЕ: пароль в браузерном коде не является защитой.
  // Только для локального макета. Перед публикацией нужна серверная авторизация.
  const password=prompt("Демо-пароль администратора (для теста: kg2026)");
  if(password==="kg2026"){openModal("adminModal");renderAdmin();}
  else if(password!==null)toast("Неверный пароль.");
});
document.getElementById("addNew").addEventListener("click",newItem);
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".backdrop").forEach(back=>back.addEventListener("click",e=>{if(e.target===back)closeModal(back.id);}));
document.getElementById("searchButton").addEventListener("click",renderCards);
document.getElementById("search").addEventListener("input",renderCards);
document.getElementById("filterCategory").addEventListener("change",renderCards);
document.getElementById("filterRegion").addEventListener("change",renderCards);
document.getElementById("quickFilters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-kind]");if(!btn)return;
  activeKind=btn.dataset.kind;
  document.querySelectorAll("[data-kind]").forEach(x=>x.classList.toggle("active",x===btn));
  renderCards();
});

setupFilters();
renderCategories();
renderCards();
