const cities = [
  {
    id: "kyiv",
    name: "Київ",
    deliveryFee: 49,
    freeDeliveryFrom: 300,
    deliveryEta: "25-35 хв",
    branches: [
      {
        id: "kyiv-podil",
        name: "Поділ",
        address: "вул. Нижній Вал 18",
        phone: "+380 67 110 18 18",
        hours: "08:00-21:00",
        pickupEta: "7-10 хв",
      },
      {
        id: "kyiv-pozniaky",
        name: "Позняки",
        address: "просп. Григоренка 22",
        phone: "+380 67 110 22 22",
        hours: "08:00-22:00",
        pickupEta: "8-12 хв",
      },
    ],
  },
  {
    id: "lviv",
    name: "Львів",
    deliveryFee: 45,
    freeDeliveryFrom: 280,
    deliveryEta: "25-35 хв",
    branches: [
      {
        id: "lviv-halytskyi",
        name: "Галицька",
        address: "вул. Братів Рогатинців 9",
        phone: "+380 67 210 09 09",
        hours: "08:00-21:00",
        pickupEta: "8-12 хв",
      },
      {
        id: "lviv-sykhiv",
        name: "Сихів",
        address: "просп. Червоної Калини 60",
        phone: "+380 67 210 60 60",
        hours: "09:00-21:00",
        pickupEta: "9-13 хв",
      },
    ],
  },
  {
    id: "odesa",
    name: "Одеса",
    deliveryFee: 55,
    freeDeliveryFrom: 320,
    deliveryEta: "30-40 хв",
    branches: [
      {
        id: "odesa-center",
        name: "Центр",
        address: "вул. Дерибасівська 14",
        phone: "+380 67 310 14 14",
        hours: "08:00-22:00",
        pickupEta: "10-15 хв",
      },
      {
        id: "odesa-tairova",
        name: "Таїрова",
        address: "вул. Академіка Корольова 72",
        phone: "+380 67 310 72 72",
        hours: "09:00-21:00",
        pickupEta: "10-14 хв",
      },
    ],
  },
  {
    id: "dnipro",
    name: "Дніпро",
    deliveryFee: 50,
    freeDeliveryFrom: 300,
    deliveryEta: "25-35 хв",
    branches: [
      {
        id: "dnipro-center",
        name: "Центр",
        address: "вул. Короленка 3",
        phone: "+380 67 410 03 03",
        hours: "08:00-21:00",
        pickupEta: "9-13 хв",
      },
      {
        id: "dnipro-peremoha",
        name: "Перемога",
        address: "наб. Перемоги 86",
        phone: "+380 67 410 86 86",
        hours: "09:00-21:00",
        pickupEta: "10-14 хв",
      },
    ],
  },
  {
    id: "kharkiv",
    name: "Харків",
    deliveryFee: 49,
    freeDeliveryFrom: 300,
    deliveryEta: "30-40 хв",
    branches: [
      {
        id: "kharkiv-sumska",
        name: "Сумська",
        address: "вул. Сумська 35",
        phone: "+380 67 510 35 35",
        hours: "08:00-21:00",
        pickupEta: "10-14 хв",
      },
      {
        id: "kharkiv-oleksiivka",
        name: "Олексіївка",
        address: "просп. Перемоги 62",
        phone: "+380 67 510 62 62",
        hours: "09:00-21:00",
        pickupEta: "10-15 хв",
      },
    ],
  },
];

const categories = [
  { id: "all", label: "Усе" },
  { id: "fried", label: "Смажені" },
  { id: "baked", label: "Печені" },
  { id: "sets", label: "Набори" },
  { id: "drinks", label: "Напої" },
];

const menuItems = [
  {
    id: "potato-fried",
    category: "fried",
    mark: "К",
    name: "Пиріжок з картоплею",
    description: "Смажений, м'яке тісто, картопля з цибулею і легким перцем.",
    price: 34,
    tags: ["хіт", "вегетаріанський"],
    featured: true,
  },
  {
    id: "meat-fried",
    category: "fried",
    mark: "М",
    name: "Пиріжок з м'ясом",
    description: "Соковита начинка з курки та яловичини, без зайвого соусу.",
    price: 48,
    tags: ["ситний", "гарячий"],
    featured: true,
  },
  {
    id: "cabbage-baked",
    category: "baked",
    mark: "К",
    name: "Печений з капустою",
    description: "Капуста, морква, спеції і тонка золотиста скоринка.",
    price: 36,
    tags: ["печений"],
    featured: false,
  },
  {
    id: "cheese-baked",
    category: "baked",
    mark: "С",
    name: "Пиріжок з сиром",
    description: "Домашній сир, трохи ванілі, теплий і не надто солодкий.",
    price: 42,
    tags: ["солодкий"],
    featured: true,
  },
  {
    id: "cherry-baked",
    category: "baked",
    mark: "В",
    name: "Пиріжок з вишнею",
    description: "Вишня у власному соку, щільна начинка без штучного присмаку.",
    price: 44,
    tags: ["солодкий", "печений"],
    featured: false,
  },
  {
    id: "mushroom-fried",
    category: "fried",
    mark: "Г",
    name: "Пиріжок з грибами",
    description: "Печериці, цибуля, зелень і тепла крафтова подача.",
    price: 46,
    tags: ["новинка"],
    featured: false,
  },
  {
    id: "lunch-set",
    category: "sets",
    mark: "2",
    name: "Набір 2+напій",
    description: "Два пиріжки на вибір і фільтр-кава або узвар.",
    price: 109,
    tags: ["вигідно"],
    featured: true,
  },
  {
    id: "family-set",
    category: "sets",
    mark: "6",
    name: "Пакет для своїх",
    description: "Шість пиріжків у крафтовому пакеті для дому або офісу.",
    price: 229,
    tags: ["крафт пакет"],
    featured: false,
  },
  {
    id: "coffee",
    category: "drinks",
    mark: "К",
    name: "Фільтр-кава",
    description: "Крафтовий стакан, чорна кришка, без сиропів і зайвого декору.",
    price: 39,
    tags: ["гарячий напій"],
    featured: false,
  },
  {
    id: "uzvar",
    category: "drinks",
    mark: "У",
    name: "Домашній узвар",
    description: "Сухофрукти, натуральний смак, пляшка 330 мл.",
    price: 35,
    tags: ["холодний напій"],
    featured: false,
  },
];

const productDetails = {
  "potato-fried": {
    weight: "95 г",
    kcal: "214 ккал",
    ingredients: ["пшеничне тісто", "картопля", "цибуля", "олія", "чорний перець"],
    allergens: ["глютен"],
  },
  "meat-fried": {
    weight: "105 г",
    kcal: "268 ккал",
    ingredients: ["пшеничне тісто", "курка", "яловичина", "цибуля", "перець"],
    allergens: ["глютен"],
  },
  "cabbage-baked": {
    weight: "98 г",
    kcal: "198 ккал",
    ingredients: ["пшеничне тісто", "капуста", "морква", "олія", "спеції"],
    allergens: ["глютен"],
  },
  "cheese-baked": {
    weight: "100 г",
    kcal: "236 ккал",
    ingredients: ["пшеничне тісто", "домашній сир", "ваніль", "цукор"],
    allergens: ["глютен", "молоко"],
  },
  "cherry-baked": {
    weight: "102 г",
    kcal: "224 ккал",
    ingredients: ["пшеничне тісто", "вишня", "цукор", "крохмаль"],
    allergens: ["глютен"],
  },
  "mushroom-fried": {
    weight: "100 г",
    kcal: "246 ккал",
    ingredients: ["пшеничне тісто", "печериці", "цибуля", "зелень", "олія"],
    allergens: ["глютен"],
  },
  "lunch-set": {
    weight: "2 пиріжки + 250 мл",
    kcal: "від 430 ккал",
    ingredients: ["2 пиріжки на вибір", "фільтр-кава або узвар", "крафтове пакування"],
    allergens: ["залежить від вибору пиріжків"],
  },
  "family-set": {
    weight: "6 пиріжків",
    kcal: "від 1180 ккал",
    ingredients: ["6 пиріжків на вибір", "крафтовий пакет", "брендова вкладка"],
    allergens: ["залежить від вибору пиріжків"],
  },
  coffee: {
    weight: "250 мл",
    kcal: "5 ккал",
    ingredients: ["арабіка", "вода"],
    allergens: ["немає"],
  },
  uzvar: {
    weight: "330 мл",
    kcal: "96 ккал",
    ingredients: ["сухофрукти", "вода", "мед", "лимон"],
    allergens: ["мед"],
  },
};

const promos = [
  {
    id: "svoi10",
    title: "Свої -10%",
    text: "Знижка на перше замовлення у застосунку. Працює для самовивозу і доставки.",
    code: "SVOI10",
    discount: 10,
    minSubtotal: 0,
  },
  {
    id: "ranok",
    title: "Ранковий набір",
    text: "Пиріжок з сиром + фільтр-кава до 11:00 за спеціальною ціною.",
    code: "RANOK",
    discount: 12,
    minSubtotal: 80,
  },
  {
    id: "office",
    title: "Пакет в офіс",
    text: "При замовленні від 6 пиріжків додаємо крафтове пакування без доплати.",
    code: "OFFICE",
    discount: 5,
    minSubtotal: 180,
  },
];

const storageKey = "pyrizhky-lab-app-v3";
const initialState = {
  cityId: "kyiv",
  branchId: "kyiv-podil",
  screen: "home",
  category: "all",
  query: "",
  orderType: "pickup",
  cart: {},
  promoCode: "",
  orders: [],
  activeOrder: null,
  favorites: [],
  spentPoints: 0,
  useBonus: false,
  profile: {
    name: "",
    phone: "",
    birthday: "",
  },
};

let state = normalizeState(loadState());
let deferredInstallPrompt = null;
let toastTimer = null;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return { ...initialState, ...saved, cart: saved?.cart || {}, orders: saved?.orders || [] };
  } catch {
    return { ...initialState };
  }
}

function normalizeState(nextState) {
  const selectedCity = cities.find((item) => item.id === nextState.cityId) || cities[0];
  const selectedBranch = selectedCity.branches.find((item) => item.id === nextState.branchId) || selectedCity.branches[0];
  return {
    ...initialState,
    ...nextState,
    cityId: selectedCity.id,
    branchId: selectedBranch.id,
    cart: nextState.cart || {},
    orders: Array.isArray(nextState.orders) ? nextState.orders : [],
    activeOrder: nextState.activeOrder || null,
    favorites: Array.isArray(nextState.favorites) ? nextState.favorites : [],
    spentPoints: Number(nextState.spentPoints || 0),
    useBonus: Boolean(nextState.useBonus),
    profile: { ...initialState.profile, ...(nextState.profile || {}) },
  };
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function currentCity() {
  return cities.find((item) => item.id === state.cityId) || cities[0];
}

function currentBranch() {
  return currentCity().branches.find((item) => item.id === state.branchId) || currentCity().branches[0];
}

function money(value) {
  return `${value.toLocaleString("uk-UA")} грн`;
}

function productInfo(item) {
  return {
    weight: "уточнюйте на точці",
    kcal: "уточнюйте",
    ingredients: ["свіже тісто", "начинка"],
    allergens: ["глютен"],
    ...(productDetails[item.id] || {}),
  };
}

function isFavorite(itemId) {
  return state.favorites.includes(itemId);
}

function loyaltyStats() {
  const spent = state.orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const earnedPoints = Math.floor(spent * 0.05);
  const points = Math.max(0, earnedPoints - Number(state.spentPoints || 0));
  const nextReward = 100;
  const progress = Math.min(100, Math.round((points / nextReward) * 100));
  return { spent, earnedPoints, points, nextReward, progress };
}

function qrCells(seed) {
  const normalizedSeed = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return Array.from({ length: 49 }, (_, index) => {
    const inCorner =
      (index < 14 && index % 7 < 2) ||
      (index < 14 && index % 7 > 4) ||
      (index > 34 && index % 7 < 2);
    return inCorner || ((index * 17 + normalizedSeed) % 5 < 2);
  });
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, quantity]) => ({
      item: menuItems.find((menuItem) => menuItem.id === id),
      quantity,
    }))
    .filter((entry) => entry.item && entry.quantity > 0);
}

function subtotal() {
  return cartEntries().reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
}

function cartCount() {
  return Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0);
}

function activePromo() {
  return promos.find((promo) => promo.code === state.promoCode) || null;
}

function discountAmount() {
  const promo = activePromo();
  if (!promo || subtotal() < promo.minSubtotal) return 0;
  return Math.round((subtotal() * promo.discount) / 100);
}

function bonusDiscountAmount() {
  if (!state.useBonus) return 0;
  if (loyaltyStats().points < 100) return 0;
  if (subtotal() < 100) return 0;
  return 50;
}

function deliveryFee() {
  if (state.orderType !== "delivery" || subtotal() === 0) return 0;
  const selectedCity = currentCity();
  return subtotal() >= selectedCity.freeDeliveryFrom ? 0 : selectedCity.deliveryFee;
}

function total() {
  return Math.max(0, subtotal() - discountAmount() - bonusDiscountAmount() + deliveryFee());
}

function normalizeSearch(value) {
  return value.trim().toLocaleLowerCase("uk-UA");
}

function isValidPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

function showToast(message) {
  const toast = $("#toast");
  const live = $("#statusLive");
  toast.textContent = message;
  live.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function setScreen(screen) {
  state.screen = screen;
  saveState();

  $$(".screen").forEach((section) => {
    section.classList.toggle("is-active", section.dataset.screen === screen);
  });

  $$(".nav-item[data-nav]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.nav === screen);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setCity(cityId) {
  const selectedCity = cities.find((item) => item.id === cityId);
  if (!selectedCity) return;

  state.cityId = selectedCity.id;
  state.branchId = selectedCity.branches[0].id;
  saveState();
  renderAll(false);
  showToast(`Місто змінено: ${selectedCity.name}`);
}

function setBranch(branchId) {
  const selectedBranch = currentCity().branches.find((item) => item.id === branchId);
  if (!selectedBranch) return;

  state.branchId = selectedBranch.id;
  saveState();
  renderAll(false);
  showToast(`Філія: ${selectedBranch.name}`);
}

function setOrderType(orderType) {
  state.orderType = orderType;
  saveState();
  renderCheckout();
  renderCart();
}

function changeQuantity(itemId, delta) {
  const nextQuantity = (state.cart[itemId] || 0) + delta;
  if (nextQuantity <= 0) {
    delete state.cart[itemId];
  } else {
    state.cart[itemId] = nextQuantity;
  }

  saveState();
  renderFeatured();
  renderMenu();
  renderCart();
}

function removeItem(itemId) {
  delete state.cart[itemId];
  saveState();
  renderFeatured();
  renderMenu();
  renderCart();
}

function toggleFavorite(itemId) {
  state.favorites = isFavorite(itemId)
    ? state.favorites.filter((favoriteId) => favoriteId !== itemId)
    : [...state.favorites, itemId];
  saveState();
  renderFeatured();
  renderMenu();
  renderProfile();
  showToast(isFavorite(itemId) ? "Додано в улюблене" : "Прибрано з улюбленого");
}

function openProduct(itemId) {
  const item = menuItems.find((menuItem) => menuItem.id === itemId);
  if (!item) return;

  const info = productInfo(item);
  const quantity = state.cart[item.id] || 0;
  $("#productDialogContent").innerHTML = `
    <div class="product-hero">
      <div class="item-visual item-visual-${item.category}" aria-hidden="true">${item.mark}</div>
      <div>
        <span class="label">${categories.find((category) => category.id === item.category)?.label || "позиція"}</span>
        <h2>${item.name}</h2>
        <p>${item.description}</p>
      </div>
    </div>
    <div class="product-facts">
      <span><strong>${money(item.price)}</strong> ціна</span>
      <span><strong>${info.weight}</strong> вага</span>
      <span><strong>${info.kcal}</strong> енергія</span>
    </div>
    <section class="product-section">
      <h3>Склад</h3>
      <p>${info.ingredients.join(", ")}.</p>
    </section>
    <section class="product-section">
      <h3>Алергени</h3>
      <p>${info.allergens.join(", ")}.</p>
    </section>
    <div class="product-actions">
      <button class="ghost-btn" type="button" data-favorite="${item.id}">
        ${isFavorite(item.id) ? "В улюбленому" : "В улюблене"}
      </button>
      <button class="primary-btn" type="button" data-add="${item.id}">
        ${quantity ? `Додати ще (${quantity})` : "Додати в кошик"}
      </button>
    </div>
  `;
  $("#productDialog").showModal();
}

function clearCart() {
  state.cart = {};
  state.promoCode = "";
  state.useBonus = false;
  saveState();
  renderFeatured();
  renderMenu();
  renderPromos();
  renderCart();
  showToast("Кошик очищено");
}

function applyPromo(code) {
  const promo = promos.find((item) => item.code === code);
  if (!promo) return;

  if (subtotal() < promo.minSubtotal) {
    showToast(`Промокод ${code} працює від ${money(promo.minSubtotal)}`);
    return;
  }

  state.promoCode = code;
  saveState();
  renderPromos();
  renderCart();
  setScreen("orders");
  showToast(`Промокод ${code} застосовано`);
}

function removePromo() {
  state.promoCode = "";
  saveState();
  renderPromos();
  renderCart();
}

function toggleBonus() {
  const loyalty = loyaltyStats();
  if (!state.useBonus && loyalty.points < 100) {
    showToast("Для списання потрібно 100 балів");
    return;
  }
  if (!state.useBonus && subtotal() < 100) {
    showToast("Бонус можна списати в замовленні від 100 грн");
    setScreen("menu");
    return;
  }

  state.useBonus = !state.useBonus;
  saveState();
  renderCart();
  renderProfile();
  showToast(state.useBonus ? "Бонус 50 грн застосовано" : "Бонус прибрано");
}

function filteredMenuItems() {
  const query = normalizeSearch(state.query);
  return menuItems.filter((item) => {
    const categoryMatch = state.category === "all" || item.category === state.category;
    const text = `${item.name} ${item.description} ${item.tags.join(" ")}`.toLocaleLowerCase("uk-UA");
    const queryMatch = !query || text.includes(query);
    return categoryMatch && queryMatch;
  });
}

function renderHome() {
  const selectedCity = currentCity();
  const selectedBranch = currentBranch();
  $("#activeCityLabel").textContent = selectedCity.name;
  $("#homeBranchName").textContent = selectedBranch.name;
  $("#homeBranchAddress").textContent = selectedBranch.address;
  $("#homePickupEta").textContent = selectedBranch.pickupEta;
  $("#homeDeliveryMeta").textContent = `${money(selectedCity.deliveryFee)} • ${selectedCity.deliveryEta}`;
  $("#homeDeliveryFree").textContent = `безкоштовно від ${money(selectedCity.freeDeliveryFrom)}`;
  $("#openStatus").textContent = `сьогодні ${selectedBranch.hours}`;
}

function renderCategories() {
  $("#categoryFilters").innerHTML = categories
    .map(
      (category) => `
        <button class="category-btn ${state.category === category.id ? "is-active" : ""}" type="button" data-category="${category.id}">
          ${category.label}
        </button>
      `
    )
    .join("");
}

function itemCard(item, featured = false) {
  const quantity = state.cart[item.id] || 0;
  const favorite = isFavorite(item.id);
  const controls = quantity
    ? `
      <div class="item-controls" aria-label="Кількість ${item.name}">
        <button class="qty-btn" type="button" data-dec="${item.id}" aria-label="Зменшити">−</button>
        <strong>${quantity}</strong>
        <button class="qty-btn" type="button" data-inc="${item.id}" aria-label="Збільшити">+</button>
      </div>
    `
    : `<button class="add-btn" type="button" data-add="${item.id}">Додати</button>`;

  return `
    <article class="menu-card ${featured ? "featured" : ""}">
      <div class="item-visual item-visual-${item.category}" aria-hidden="true">${item.mark}</div>
      <div class="item-content">
        <div class="item-meta">
          <div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
          </div>
          <div class="item-side">
            <button class="favorite-btn ${favorite ? "is-active" : ""}" type="button" data-favorite="${item.id}" aria-label="${favorite ? "Прибрати з улюбленого" : "Додати в улюблене"}">★</button>
            <span class="price">${money(item.price)}</span>
          </div>
        </div>
        <div class="tags">
          ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
        <div class="item-actions">
          <button class="details-btn" type="button" data-detail="${item.id}">Докладніше</button>
          ${controls}
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  $("#featuredMenu").innerHTML = menuItems
    .filter((item) => item.featured)
    .map((item) => itemCard(item, true))
    .join("");
}

function renderMenu() {
  renderCategories();
  const items = filteredMenuItems();
  $("#menuSearch").value = state.query;
  $("#menuResultMeta").textContent = items.length
    ? `Знайдено ${items.length} позицій. Обрана філія: ${currentBranch().name}.`
    : "Нічого не знайдено. Спробуйте інший запит або категорію.";

  $("#menuGrid").innerHTML = items.length
    ? items.map((item) => itemCard(item)).join("")
    : `
      <div class="empty-state empty-card">
        <strong>Немає позицій</strong>
        <p>Очистіть пошук або оберіть іншу категорію.</p>
        <button class="ghost-btn" type="button" data-action="clear-search">Очистити пошук</button>
      </div>
    `;
}

function renderPromos() {
  const currentSubtotal = subtotal();
  $("#promoList").innerHTML = promos
    .map((promo) => {
      const isActive = state.promoCode === promo.code;
      const isAvailable = currentSubtotal >= promo.minSubtotal;
      const meta = promo.minSubtotal ? `від ${money(promo.minSubtotal)}` : "без мінімальної суми";
      return `
        <article class="promo-card ${isActive ? "is-selected" : ""}">
          <h2>${promo.title}</h2>
          <p>${promo.text}</p>
          <div class="promo-footer">
            <span class="promo-code">${promo.code}</span>
            <span class="label">-${promo.discount}% • ${meta}</span>
          </div>
          <button class="small-link" type="button" data-promo="${promo.code}" ${isActive ? "disabled" : ""}>
            ${isActive ? "Застосовано" : isAvailable ? "Застосувати" : "Застосувати пізніше"}
          </button>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  if (state.useBonus && bonusDiscountAmount() === 0) {
    state.useBonus = false;
    saveState();
  }

  const entries = cartEntries();
  const badge = $("#cartBadge");
  badge.textContent = cartCount();
  badge.classList.toggle("is-visible", cartCount() > 0);

  if (!entries.length) {
    $("#cartList").innerHTML = $("#emptyCartTemplate").innerHTML;
    $("#cartSummary").innerHTML = "";
    return;
  }

  $("#cartList").innerHTML = entries
    .map(
      ({ item, quantity }) => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <p>${money(item.price)} за 1 шт. • ${money(item.price * quantity)}</p>
          </div>
          <div class="quantity-controls">
            <button class="qty-btn" type="button" data-dec="${item.id}" aria-label="Зменшити">−</button>
            <span>${quantity}</span>
            <button class="qty-btn" type="button" data-inc="${item.id}" aria-label="Збільшити">+</button>
            <button class="qty-btn danger" type="button" data-remove="${item.id}" aria-label="Видалити">×</button>
          </div>
        </div>
      `
    )
    .join("");

  const promo = activePromo();
  const promoLine = promo
    ? `
      <div class="summary-row">
        <span>Промокод ${promo.code}</span>
        <button class="inline-btn" type="button" data-action="remove-promo">прибрати</button>
      </div>
    `
    : `
      <div class="summary-row">
        <span>Промокод</span>
        <button class="inline-btn" type="button" data-nav="promos">обрати</button>
      </div>
    `;

  const loyalty = loyaltyStats();
  const canUseBonus = loyalty.points >= 100 && subtotal() >= 100;
  const bonusLine = `
    <div class="summary-row">
      <span>Бонуси</span>
      <button class="inline-btn" type="button" data-action="toggle-bonus" ${!state.useBonus && !canUseBonus ? "disabled" : ""}>
        ${state.useBonus ? "прибрати −50 грн" : canUseBonus ? "списати 100 балів" : `${loyalty.points}/100 балів`}
      </button>
    </div>
  `;

  $("#cartSummary").innerHTML = `
    <div class="summary-row"><span>Сума</span><strong>${money(subtotal())}</strong></div>
    ${promoLine}
    <div class="summary-row"><span>Знижка</span><strong>${money(discountAmount())}</strong></div>
    ${bonusLine}
    <div class="summary-row"><span>Списання балів</span><strong>${bonusDiscountAmount() ? `-${money(bonusDiscountAmount())}` : "0 грн"}</strong></div>
    <div class="summary-row"><span>Доставка</span><strong>${deliveryFee() ? money(deliveryFee()) : "0 грн"}</strong></div>
    <div class="summary-row total"><span>До сплати</span><strong>${money(total())}</strong></div>
    <div class="cart-actions">
      <button class="ghost-btn" type="button" data-action="clear-cart">Очистити</button>
      <button class="primary-btn" type="button" data-nav="orders">Оформити</button>
    </div>
    <p class="form-hint">${currentCity().name}, ${currentBranch().name}. ${state.orderType === "pickup" ? `Самовивіз ${currentBranch().pickupEta}` : `Доставка ${currentCity().deliveryEta}`}.</p>
  `;
}

function renderCheckout() {
  $$("input[name='orderType']").forEach((input) => {
    input.checked = input.value === state.orderType;
  });

  $("#branchSelect").innerHTML = currentCity().branches
    .map((branch) => `<option value="${branch.id}" ${branch.id === state.branchId ? "selected" : ""}>${branch.name} - ${branch.address}</option>`)
    .join("");

  const deliveryFields = $("#deliveryFields");
  deliveryFields.hidden = state.orderType !== "delivery";
  $$("[name='address']").forEach((input) => {
    input.required = state.orderType === "delivery";
  });
}

function renderCustomerDefaults() {
  const form = $("#orderForm");
  if (!form) return;

  if (!form.elements.name.value && state.profile.name) form.elements.name.value = state.profile.name;
  if (!form.elements.phone.value && state.profile.phone) form.elements.phone.value = state.profile.phone;
}

function renderLocations() {
  $("#locationList").innerHTML = cities
    .map(
      (cityItem) => `
        <article class="location-card ${cityItem.id === state.cityId ? "is-selected" : ""}">
          <div class="section-heading">
            <div>
              <span class="label">${cityItem.id === state.cityId ? "обрано" : "місто"}</span>
              <h2>${cityItem.name}</h2>
              <p>Доставка ${cityItem.deliveryEta} • ${money(cityItem.deliveryFee)}</p>
            </div>
            <button class="small-link" type="button" data-city="${cityItem.id}">Обрати</button>
          </div>
          <div class="branch-list">
            ${cityItem.branches
              .map(
                (branchItem) => `
                  <button class="branch-card ${branchItem.id === state.branchId ? "is-selected" : ""}" type="button" data-city="${cityItem.id}" data-branch="${branchItem.id}">
                    <strong>${branchItem.name}</strong>
                    <span>${branchItem.address}</span>
                    <small>${branchItem.hours} • самовивіз ${branchItem.pickupEta}</small>
                  </button>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderCityDialog() {
  $("#cityDialogList").innerHTML = cities
    .map(
      (cityItem) => `
        <button class="city-choice ${cityItem.id === state.cityId ? "is-selected" : ""}" type="button" data-city="${cityItem.id}">
          <strong>${cityItem.name}</strong>
          <span>Філій: ${cityItem.branches.length}. Доставка ${cityItem.deliveryEta}, ${money(cityItem.deliveryFee)}.</span>
        </button>
      `
    )
    .join("");
}

function renderHistory() {
  if (!state.orders.length) {
    $("#orderHistory").innerHTML = `<p class="form-hint">Поки що немає оформлених замовлень.</p>`;
    return;
  }

  $("#orderHistory").innerHTML = state.orders
    .slice(0, 6)
    .map(
      (order) => `
        <article class="history-item">
          <div class="section-heading">
            <div>
              <strong>${order.id}</strong>
              <p>${order.city}, ${order.branch} • ${order.typeLabel}</p>
            </div>
            <span class="price">${money(order.total)}</span>
          </div>
          <p>${order.createdAt} • ${order.itemsCount} позицій • ${order.eta}</p>
          <button class="small-link" type="button" data-repeat="${order.id}">Повторити</button>
        </article>
      `
    )
    .join("");
}

function renderNetworkState() {
  const isOnline = navigator.onLine;
  $("#networkLabel").textContent = isOnline ? "online" : "offline";
  $("#networkLabel").classList.toggle("is-offline", !isOnline);
}

function orderStatus(order) {
  const ageMinutes = Math.floor((Date.now() - Number(order.createdAtMs || Date.now())) / 60000);
  const isDelivery = order.orderType === "delivery" || order.typeLabel === "Доставка";
  const steps = isDelivery
    ? ["Прийнято", "Готуємо", "Передано кур'єру", "Доставлено"]
    : ["Прийнято", "Готуємо", "Очікує видачі", "Видано"];
  const index = Math.min(steps.length - 1, Math.max(0, Math.floor(ageMinutes / 8)));
  return { label: steps[index], index, steps };
}

function renderQr(seed) {
  return qrCells(seed)
    .map((active) => `<span class="${active ? "is-dark" : ""}"></span>`)
    .join("");
}

function activeOrderMarkup(order, compact = false) {
  const status = orderStatus(order);
  return `
    <div class="active-order-head">
      <div>
        <span class="label">активне замовлення</span>
        <h2>${order.id}</h2>
        <p>${order.city}, ${order.branch} • ${order.typeLabel} • ${order.eta}</p>
      </div>
      <div class="mini-qr" aria-label="Код замовлення">${renderQr(order.id)}</div>
    </div>
    <div class="status-steps" aria-label="Статус замовлення">
      ${status.steps
        .map((step, index) => `<span class="${index <= status.index ? "is-done" : ""}">${step}</span>`)
        .join("")}
    </div>
    ${compact ? "" : `<button class="small-link" type="button" data-action="complete-active-order">Позначити отриманим</button>`}
  `;
}

function renderActiveOrder() {
  const targets = [$("#homeActiveOrder"), $("#activeOrderCard")];
  targets.forEach((target, index) => {
    if (!target) return;
    if (!state.activeOrder) {
      target.hidden = true;
      target.innerHTML = "";
      return;
    }

    target.hidden = false;
    target.innerHTML = activeOrderMarkup(state.activeOrder, index === 0);
  });
}

function renderProfile() {
  const form = $("#profileForm");
  if (!form) return;

  form.elements.profileName.value = state.profile.name;
  form.elements.profilePhone.value = state.profile.phone;
  form.elements.profileBirthday.value = state.profile.birthday;

  const loyalty = loyaltyStats();
  $("#loyaltyPoints").textContent = `${loyalty.points} балів`;
  $("#loyaltyProgress").style.width = `${loyalty.progress}%`;
  $("#loyaltyText").textContent = loyalty.points
    ? `Нараховано ${loyalty.earnedPoints}, списано ${state.spentPoints}. До бонусу 100 балів залишилось ${Math.max(0, loyalty.nextReward - loyalty.points)}.`
    : "Оформіть перше замовлення, щоб отримати бали.";
  const bonusToggle = $("#bonusToggle");
  const canUseBonus = loyalty.points >= 100 && subtotal() >= 100;
  bonusToggle.disabled = !state.useBonus && !canUseBonus;
  bonusToggle.textContent = state.useBonus
    ? "Бонус −50 грн застосовано"
    : loyalty.points >= 100 && subtotal() < 100
      ? "Додайте замовлення від 100 грн"
      : loyalty.points >= 100
        ? "Списати 100 балів"
      : `Потрібно ще ${Math.max(0, 100 - loyalty.points)} балів`;

  const favorites = state.favorites
    .map((id) => menuItems.find((item) => item.id === id))
    .filter(Boolean);

  $("#favoritesList").innerHTML = favorites.length
    ? favorites
        .map(
          (item) => `
            <article class="favorite-row">
              <div>
                <strong>${item.name}</strong>
                <p>${money(item.price)} • ${item.tags.join(", ")}</p>
              </div>
              <button class="small-link" type="button" data-add="${item.id}">Додати</button>
            </article>
          `
        )
        .join("")
    : `<p class="form-hint">Натисніть ★ біля позиції в меню, щоб зберегти її тут.</p>`;
}

function renderInstallButton() {
  const header = $(".top-row");
  let button = $("#installButton");
  if (!deferredInstallPrompt) {
    button?.remove();
    return;
  }

  if (!button) {
    button = document.createElement("button");
    button.id = "installButton";
    button.className = "install-pill";
    button.type = "button";
    button.dataset.action = "install-app";
    button.textContent = "встановити";
    header.append(button);
  }
}

function renderAll(restoreScreen = true) {
  renderHome();
  renderFeatured();
  renderMenu();
  renderPromos();
  renderCheckout();
  renderCustomerDefaults();
  renderCart();
  renderLocations();
  renderCityDialog();
  renderHistory();
  renderActiveOrder();
  renderProfile();
  renderNetworkState();
  renderInstallButton();

  if (restoreScreen) {
    setScreen(state.screen);
  }
}

function submitOrder(form) {
  if (!cartCount()) {
    $("#orderHint").textContent = "Спочатку додайте позиції в кошик.";
    setScreen("menu");
    return;
  }

  if (!isValidPhone(form.elements.phone.value)) {
    form.elements.phone.setCustomValidity("Введіть коректний номер телефону");
  } else {
    form.elements.phone.setCustomValidity("");
  }

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const typeLabel = state.orderType === "pickup" ? "Самовивіз" : "Доставка";
  const eta = state.orderType === "pickup" ? currentBranch().pickupEta : currentCity().deliveryEta;
  const now = Date.now();
  const usedBonus = bonusDiscountAmount() > 0;
  const order = {
    id: `LAB-${now.toString().slice(-6)}`,
    city: currentCity().name,
    branch: currentBranch().name,
    orderType: state.orderType,
    typeLabel,
    total: total(),
    promoCode: state.promoCode,
    bonusDiscount: bonusDiscountAmount(),
    itemsCount: cartCount(),
    eta,
    time: formData.get("time"),
    payment: formData.get("payment"),
    address: formData.get("address") || "",
    apartment: formData.get("apartment") || "",
    items: cartEntries().map(({ item, quantity }) => ({ id: item.id, quantity })),
    createdAtMs: now,
    createdAt: new Date().toLocaleString("uk-UA", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }),
    customer: {
      name: formData.get("name"),
      phone: formData.get("phone"),
    },
  };

  state.orders = [order, ...state.orders].slice(0, 10);
  state.activeOrder = order;
  if (usedBonus) state.spentPoints += 100;
  if (!state.profile.name && order.customer.name) state.profile.name = order.customer.name;
  if (!state.profile.phone && order.customer.phone) state.profile.phone = order.customer.phone;
  state.cart = {};
  state.promoCode = "";
  state.useBonus = false;
  saveState();
  form.reset();
  $("#orderHint").textContent = "Після підтвердження замовлення збережеться в історії на цьому пристрої.";
  $("#orderDialogTitle").textContent = order.id;
  $("#orderQr").innerHTML = renderQr(order.id);
  $("#orderDialogText").textContent = `${typeLabel}, ${currentCity().name}, ${currentBranch().name}. Орієнтовний час: ${eta}. До сплати: ${money(order.total)}.`;
  renderAll();
  $("#orderDialog").showModal();
}

function completeActiveOrder() {
  if (!state.activeOrder) return;
  state.activeOrder = null;
  saveState();
  renderActiveOrder();
  showToast("Замовлення позначено отриманим");
}

function saveProfile(form) {
  const formData = new FormData(form);
  const phone = String(formData.get("profilePhone") || "").trim();
  if (phone && !isValidPhone(phone)) {
    form.elements.profilePhone.setCustomValidity("Введіть коректний номер телефону");
    form.reportValidity();
    return;
  }
  form.elements.profilePhone.setCustomValidity("");

  state.profile = {
    name: String(formData.get("profileName") || "").trim(),
    phone,
    birthday: String(formData.get("profileBirthday") || ""),
  };
  saveState();
  renderProfile();
  showToast("Профіль збережено");
}

function clearFavorites() {
  state.favorites = [];
  saveState();
  renderFeatured();
  renderMenu();
  renderProfile();
  showToast("Улюблене очищено");
}

function exportData() {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: "Пиріжки.lab",
    state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `pyrizhky-lab-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Дані експортовано");
}

function resetAppData() {
  if (!confirm("Скинути профіль, кошик, історію та улюблене?")) return;
  localStorage.removeItem(storageKey);
  state = normalizeState({ ...initialState });
  saveState();
  renderAll();
  showToast("Дані застосунку скинуто");
}

function repeatOrder(orderId) {
  const order = state.orders.find((item) => item.id === orderId);
  if (!order) return;

  state.cart = {};
  order.items.forEach((item) => {
    state.cart[item.id] = item.quantity;
  });
  saveState();
  renderAll();
  setScreen("orders");
  showToast(`Замовлення ${orderId} додано в кошик`);
}

document.addEventListener("click", async (event) => {
  const target = event.target.closest(
    "[data-nav], [data-action], [data-category], [data-add], [data-inc], [data-dec], [data-remove], [data-city], [data-branch], [data-promo], [data-repeat], [data-favorite], [data-detail]"
  );

  if (!target) return;

  if (target.dataset.nav) setScreen(target.dataset.nav);
  if (target.dataset.action === "open-city") $("#cityDialog").showModal();
  if (target.dataset.action === "clear-search") {
    state.query = "";
    saveState();
    renderMenu();
  }
  if (target.dataset.action === "clear-cart") clearCart();
  if (target.dataset.action === "remove-promo") removePromo();
  if (target.dataset.action === "clear-history") {
    state.orders = [];
    saveState();
    renderHistory();
    renderProfile();
    showToast("Історію очищено");
  }
  if (target.dataset.action === "clear-favorites") clearFavorites();
  if (target.dataset.action === "complete-active-order") completeActiveOrder();
  if (target.dataset.action === "export-data") exportData();
  if (target.dataset.action === "reset-app") resetAppData();
  if (target.dataset.action === "install-app" && deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    renderInstallButton();
  }
  if (target.dataset.category) {
    state.category = target.dataset.category;
    saveState();
    renderMenu();
  }
  if (target.dataset.add) changeQuantity(target.dataset.add, 1);
  if (target.dataset.inc) changeQuantity(target.dataset.inc, 1);
  if (target.dataset.dec) changeQuantity(target.dataset.dec, -1);
  if (target.dataset.remove) removeItem(target.dataset.remove);
  if (target.dataset.city) {
    setCity(target.dataset.city);
    if (target.dataset.branch) setBranch(target.dataset.branch);
    if ($("#cityDialog").open) $("#cityDialog").close();
  }
  if (target.dataset.branch && !target.dataset.city) setBranch(target.dataset.branch);
  if (target.dataset.promo) applyPromo(target.dataset.promo);
  if (target.dataset.repeat) repeatOrder(target.dataset.repeat);
  if (target.dataset.favorite) toggleFavorite(target.dataset.favorite);
  if (target.dataset.detail) openProduct(target.dataset.detail);
});

$("#menuSearch").addEventListener("input", (event) => {
  state.query = event.target.value;
  saveState();
  renderMenu();
});

$("#branchSelect").addEventListener("change", (event) => {
  setBranch(event.target.value);
});

$$("input[name='orderType']").forEach((input) => {
  input.addEventListener("change", (event) => {
    setOrderType(event.target.value);
  });
});

$("#orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  submitOrder(event.currentTarget);
});

$("#profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  saveProfile(event.currentTarget);
});

window.addEventListener("online", () => {
  renderNetworkState();
  showToast("З'єднання відновлено");
});

window.addEventListener("offline", () => {
  renderNetworkState();
  showToast("Офлайн режим: меню доступне з кешу");
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  renderInstallButton();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

renderAll();
setInterval(renderActiveOrder, 60000);
