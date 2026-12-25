const pantryItems = [
  { id: 1, name: "Avocados", quantity: "4 pcs", category: "Fruit", emoji: "🥑", expiry: "2 days" },
  { id: 2, name: "Baby Spinach", quantity: "1 bag", category: "Vegetables", emoji: "🥬", expiry: "1 day" },
  { id: 3, name: "Greek Yogurt", quantity: "2 cups", category: "Dairy", emoji: "🥛", expiry: "7 days" },
  { id: 4, name: "Cherry Tomatoes", quantity: "3 cups", category: "Vegetables", emoji: "🍅", expiry: "4 days" },
  { id: 5, name: "Eggs", quantity: "8 pcs", category: "Protein", emoji: "🥚", expiry: "18 days" },
  { id: 6, name: "Brown Rice", quantity: "1 bag", category: "Pantry", emoji: "🍚", expiry: "155 days" },
  { id: 7, name: "Almond Milk", quantity: "1 carton", category: "Drinks", emoji: "🥛", expiry: "9 days" }
];

let shoppingItems = [
  { id: 1, name: "Fresh basil", quantity: "1 bunch", category: "Vegetables", done: false },
  { id: 2, name: "Wholegrain pasta", quantity: "1 pack", category: "Pantry", done: false },
  { id: 3, name: "Blueberries", quantity: "250 g", category: "Fruit", done: true }
];

const recipes = [
  { title: "Creamy Avocado Pasta", text: "Fresh, quick and satisfying", time: "20 min", match: "92%", emoji: "🍝" },
  { title: "Spinach Rice Bowl", text: "A nourishing pantry dinner", time: "25 min", match: "86%", emoji: "🥗" },
  { title: "Tomato Yogurt Toast", text: "Crunchy, creamy and bright", time: "10 min", match: "81%", emoji: "🥪" }
];

let selectedCategory = "All";
let modalMode = "pantry";

const itemCard = (item) => `
  <article class="item-card">
    <div class="item-emoji">${item.emoji}</div>
    <div class="item-copy"><strong>${item.name}</strong><small>${item.quantity} · ${item.category}</small></div>
    ${item.expiry ? `<span class="expiry-badge">${item.expiry}</span>` : ""}
  </article>`;

function renderPantry() {
  const categories = ["All", ...new Set(pantryItems.map((item) => item.category))];
  document.getElementById("category-filters").innerHTML = categories.map((category) =>
    `<button class="filter-button ${category === selectedCategory ? "active" : ""}" type="button" data-category="${category}">${category}</button>`
  ).join("");

  const visible = selectedCategory === "All"
    ? pantryItems
    : pantryItems.filter((item) => item.category === selectedCategory);
  document.getElementById("pantry-list").innerHTML = visible.map(itemCard).join("");
  document.getElementById("expiring-list").innerHTML = pantryItems
    .filter((item) => item.expiry && parseInt(item.expiry, 10) <= 7)
    .slice(0, 4)
    .map(itemCard)
    .join("");

  document.getElementById("pantry-count").textContent = pantryItems.length;
  document.getElementById("health-item-count").textContent = pantryItems.length;
  document.getElementById("profile-pantry-count").textContent = pantryItems.length;
  document.getElementById("soon-count").textContent = pantryItems.filter((item) => item.expiry && parseInt(item.expiry, 10) <= 7).length;
}

function renderRecipes() {
  const html = recipes.map((recipe) => `
    <article class="recipe-card">
      <div class="recipe-image">${recipe.emoji}</div>
      <div class="recipe-body">
        <span class="match">${recipe.match} match</span>
        <h3>${recipe.title}</h3>
        <p>${recipe.text}</p>
        <div class="recipe-meta"><span>◷ ${recipe.time}</span><span>›</span></div>
      </div>
    </article>`).join("");
  document.getElementById("home-recipes").innerHTML = html;
  document.getElementById("recipe-list").innerHTML = html;
}

function renderShopping() {
  document.getElementById("shopping-list").innerHTML = shoppingItems.map((item) => `
    <article class="shopping-row ${item.done ? "done" : ""}" data-shopping-id="${item.id}">
      <button class="check-button" type="button" aria-label="${item.done ? "Mark incomplete" : "Mark complete"}">${item.done ? "✓" : ""}</button>
      <div><strong>${item.name}</strong><small>${item.quantity} · ${item.category}</small></div>
      <button class="remove-button" type="button" aria-label="Remove ${item.name}">×</button>
    </article>`).join("");

  const remaining = shoppingItems.filter((item) => !item.done).length;
  const completed = shoppingItems.length - remaining;
  document.getElementById("shopping-remaining").textContent = `${remaining} remaining`;
  document.getElementById("shopping-progress").style.width = shoppingItems.length ? `${(completed / shoppingItems.length) * 100}%` : "0%";
}

function showView(viewName) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
  document.getElementById(`${viewName}-view`)?.classList.add("active");
  const navItem = document.querySelector(`.nav-item[data-view="${viewName}"]`);
  if (navItem) navItem.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.view));
});

document.getElementById("category-filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderPantry();
});

document.querySelectorAll("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    modalMode = button.dataset.openModal;
    document.getElementById("modal-title").textContent = modalMode === "shopping" ? "Add shopping item" : "Add pantry item";
    document.getElementById("modal-backdrop").hidden = false;
    document.getElementById("item-name").focus();
  });
});

document.getElementById("modal-close").addEventListener("click", () => {
  document.getElementById("modal-backdrop").hidden = true;
});

document.getElementById("modal-backdrop").addEventListener("click", (event) => {
  if (event.target.id === "modal-backdrop") event.target.hidden = true;
});

document.getElementById("add-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("item-name").value.trim();
  const quantity = document.getElementById("item-quantity").value.trim();
  if (!name || !quantity) return;

  if (modalMode === "shopping") {
    shoppingItems.push({
      id: Date.now(),
      name,
      quantity,
      category: "Pantry",
      done: false
    });
    renderShopping();
  } else {
    pantryItems.push({
      id: Date.now(),
      name,
      quantity,
      category: "Pantry",
      emoji: "📦",
      expiry: "30 days"
    });
    renderPantry();
  }

  event.currentTarget.reset();
  document.getElementById("modal-backdrop").hidden = true;
  showToast(`${name} added`);
});

document.getElementById("shopping-list").addEventListener("click", (event) => {
  const row = event.target.closest("[data-shopping-id]");
  if (!row) return;
  const id = Number(row.dataset.shoppingId);
  if (event.target.classList.contains("check-button")) {
    shoppingItems = shoppingItems.map((item) => item.id === id ? { ...item, done: !item.done } : item);
  }
  if (event.target.classList.contains("remove-button")) {
    shoppingItems = shoppingItems.filter((item) => item.id !== id);
  }
  renderShopping();
});

document.getElementById("global-search").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  if (!query) {
    renderPantry();
    return;
  }
  const matches = pantryItems.filter((item) =>
    item.name.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query)
  );
  document.getElementById("pantry-list").innerHTML = matches.length
    ? matches.map(itemCard).join("")
    : `<p class="empty-state">No pantry items found.</p>`;
});

renderPantry();
renderRecipes();
renderShopping();
