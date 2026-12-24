
// Each photo uses an online image.
// You can replace the URL with "assets/images/pizza.jpg" later.
const photo = id => {
  const localImages = {
    "photo-1521389508051-d7ffb5dc8bbf": "pesto-pasta.jpg",
    "photo-1510707577719-a56830dbd9b2": "espresso.jpg",
    "photo-1586788680434-30d324b2d4d4": "red-velvet-cake.jpg",
    "photo-1513558161293-cdaf765edfd7": "lemon-mint-cooler.jpg"
  };

  if (localImages[id]) {
    return `assets/images/${localImages[id]}`;
  }

  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
};
const menu = [
  ["Pizza", "Margherita Pizza", 249, "Tomato, mozzarella and basil.", "photo-1574071318508-1cdbab80d002"],
  ["Pizza", "Pepperoni Pizza", 399, "Mozzarella and pepperoni on a crisp crust.", "photo-1628840042765-356cda07504e"],
  ["Pizza", "Farmhouse Pizza", 329, "Peppers, onions, mushrooms and cheese.", "photo-1513104890138-7c749659a591"],
  ["Pizza", "Four Cheese Pizza", 379, "A rich blend of four cheeses.", "photo-1579751626657-72bc17010498"],

  ["Burgers", "Classic Cheeseburger", 249, "Grilled patty, cheddar and house sauce.", "photo-1568901346375-23c9450c58cd"],
  ["Burgers", "Crispy Chicken Burger", 279, "Crispy chicken, lettuce and mayo.", "photo-1606755962773-d324e0a13086"],
  ["Burgers", "Double Smash Burger", 349, "Two smashed patties with melted cheese.", "photo-1550547660-d9450f859349"],
  ["Burgers", "Veggie Burger", 219, "Vegetable patty with fresh salad.", "photo-1520072959219-c595dc870360"],

  ["Pasta", "Penne Alfredo", 289, "Penne in a creamy Parmesan sauce.", "photo-1645112411341-6c4fd023714a"],
  ["Pasta", "Spaghetti Bolognese", 349, "Slow-cooked tomato and beef sauce.", "photo-1551892374-ecf8754cf8b0"],
  ["Pasta", "Arrabbiata Pasta", 259, "Tomato, garlic and a little chilli.", "photo-1473093295043-cdd812d0e601"],
  ["Pasta", "Pesto Pasta", 299, "Basil pesto, olive oil and Parmesan.", "photo-1521389508051-d7ffb5dc8bbf"],

  ["Sides", "French Fries", 129, "Golden fries with sea salt.", "photo-1573080496219-bb080dd4f877"],
  ["Sides", "Loaded Fries", 199, "Fries with cheese and spicy sauce.", "photo-1639024471283-03518883512d"],
  ["Sides", "Garlic Bread", 159, "Toasted bread with garlic butter.", "photo-1619535860434-ba1d8fa12536"],
  ["Sides", "Chicken Wings", 249, "Crispy wings with smoky BBQ sauce.", "photo-1567620832903-9fc6debc209f"],

  ["Sandwiches", "Grilled Cheese", 179, "Toasted sourdough and melted cheese.", "photo-1528735602780-2552fd46c7af"],
  ["Sandwiches", "Club Sandwich", 249, "Triple-layer sandwich with chicken and salad.", "photo-1539252554453-80ab65ce3586"],
  ["Sandwiches", "Chicken Wrap", 229, "Grilled chicken, lettuce and creamy dressing.", "photo-1626700051175-6818013e1d4f"],

  ["Breakfast", "Pancake Stack", 219, "Fluffy pancakes with syrup.", "photo-1528207776546-365bb710ee93"],
  ["Breakfast", "Belgian Waffles", 239, "Crisp waffles with cream and fruit.", "photo-1562376552-0d160a2f238d"],
  ["Breakfast", "French Toast", 199, "Golden toast with cinnamon and berries.", "photo-1484723091739-30a097e8f929"],
  ["Breakfast", "English Breakfast", 349, "Eggs, toast, beans and grilled sides.", "photo-1533089860892-a7c6f0a88666"],

  ["Coffee", "Cappuccino", 149, "Espresso with steamed milk and foam.", "photo-1572442388796-11668a67e53d"],
  ["Coffee", "Café Latte", 159, "Smooth espresso with creamy milk.", "photo-1541167760496-1628856ab772"],
  ["Coffee", "Café Mocha", 189, "Espresso, chocolate and steamed milk.", "photo-1514432324607-a09d9b4aefdd"],
  ["Coffee", "Iced Coffee", 179, "Chilled coffee served over ice.", "photo-1461023058943-07fcbe16d735"],
  ["Coffee", "Espresso", 99, "A short, bold shot of espresso.", "photo-1510707577719-a56830dbd9b2"],

  ["Cakes", "Chocolate Fudge Cake", 219, "Chocolate sponge and silky ganache.", "photo-1578985545062-69928b1d9587"],
  ["Cakes", "New York Cheesecake", 249, "Creamy cheesecake on a biscuit base.", "photo-1533134242443-d4fd215305ad"],
  ["Cakes", "Red Velvet Cake", 229, "Velvet sponge with cream cheese frosting.", "photo-1586788680434-30d324b2d4d4"],
  ["Cakes", "Tiramisu", 259, "Coffee-soaked layers with mascarpone.", "photo-1571877227200-a0d98ea607e9"],

  ["Desserts", "Chocolate Brownie", 169, "Warm, rich chocolate brownie.", "photo-1606313564200-e75d5e30476c"],
  ["Desserts", "Chocolate Sundae", 189, "Ice cream with chocolate sauce.", "photo-1563805042-7684c019e1cb"],
  ["Desserts", "Chocolate Chip Cookie", 99, "A soft cookie with chocolate chunks.", "photo-1499636136210-6f4ee915583e"],

  ["Drinks", "Chocolate Milkshake", 199, "Thick chocolate shake with cream.", "photo-1572490122747-3968b75cc699"],
  ["Drinks", "Strawberry Shake", 199, "Creamy strawberry milkshake.", "photo-1579954115545-a95591f28bfc"],
  ["Drinks", "Lemon Mint Cooler", 139, "Fresh lemon, mint and sparkling water.", "photo-1513558161293-cdaf765edfd7"],
  ["Drinks", "Mango Smoothie", 179, "Blended mango and yogurt.", "photo-1553530666-ba11a7da3888"]
].map(([category, name, price, description, image], id) => ({
  id, category, name, price, description, image: photo(image)
}));

const $ = id => document.getElementById(id);
const categories = ["All", ...new Set(menu.map(item => item.category))];
let selectedCategory = "All";
let currentItem = null;
let quantity = 1;
let cart = {};

try {
  cart = JSON.parse(localStorage.getItem("genz-cart") || "{}");
} catch {
  cart = {};
}

function money(value) {
  return "₹" + value.toLocaleString("en-IN");
}

function renderCategories() {
  $("categories").innerHTML = categories.map(category => `
    <button class="category ${category === selectedCategory ? "active" : ""}"
      data-category="${category}"
      aria-pressed="${category === selectedCategory}">
      ${category}
    </button>
  `).join("");
}

function renderMenu() {
  const search = $("search").value.trim().toLowerCase();

  const items = menu.filter(item =>
    (selectedCategory === "All" || item.category === selectedCategory) &&
    `${item.name} ${item.category} ${item.description}`
      .toLowerCase().includes(search)
  );

  $("menu").innerHTML = items.length ? items.map(item => `
    <article class="food-card">
      <button class="food-open" data-item="${item.id}"
        aria-label="View ${item.name}, ${money(item.price)}">
        <div class="photo">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="food-info">
          <span class="tag">${item.category}</span>
          <h2>${item.name}</h2>
          <p>${item.description}</p>
          <div class="card-bottom">
            <span class="price">${money(item.price)}</span>
            <span class="view">View dish ↗</span>
          </div>
        </div>
      </button>
    </article>
  `).join("") : "<p>No dishes found. Try another search.</p>";
}

function openDish(id) {
  currentItem = menu.find(item => item.id === id);
  if (!currentItem) return;
  quantity = 1;
  const item = currentItem;

  $("detailContent").innerHTML = `
    <div class="photo detail-photo">
      <img src="${item.image}" alt="${item.name}">
    </div>
    <div class="detail-body">
      <span class="tag">${item.category}</span>
      <h2>${item.name}</h2>
      <p>${item.description}</p>
      <div class="price">${money(item.price)}</div>
      <div class="quantity">
        <button id="minus" aria-label="Decrease quantity">−</button>
        <strong id="qty">1</strong>
        <button id="plus" aria-label="Increase quantity">+</button>
      </div>
      <button class="pill wide" id="addToCart">
        Add to cart · ${money(item.price)}
      </button>
    </div>
  `;

  $("minus").onclick = () => {
    quantity = Math.max(1, quantity - 1);
    updateQuantity();
  };
  $("plus").onclick = () => {
    quantity = Math.min(99, quantity + 1);
    updateQuantity();
  };
  $("addToCart").onclick = () => {
    cart[item.id] = (cart[item.id] || 0) + quantity;
    saveCart();
    $("detail").close();
    $("openCart").animate(
      [{ transform: "scale(1.15)" }, { transform: "scale(1)" }],
      { duration: 250 }
    );
  };

  $("detail").showModal();
}

function updateQuantity() {
  $("qty").textContent = quantity;
  $("addToCart").textContent =
    `Add to cart · ${money(currentItem.price * quantity)}`;
}

function saveCart() {
  try {
    localStorage.setItem("genz-cart", JSON.stringify(cart));
  } catch {}
  renderCart();
}

function renderCart() {
  let count = 0;
  let total = 0;

  const rows = menu.filter(item => cart[item.id] > 0).map(item => {
    const qty = cart[item.id];
    count += qty;
    total += item.price * qty;
    return `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong><br>
          ${qty} × ${money(item.price)}
        </div>
        <div>
          <strong>${money(qty * item.price)}</strong><br>
          <button class="remove" data-remove="${item.id}">Remove</button>
        </div>
      </div>
    `;
  });

  $("cartCount").textContent = count;
  $("cartItems").innerHTML = rows.join("") || "<p>Your cart is empty.</p>";
  $("total").textContent = `Total: ${money(total)}`;
  $("clearCart").disabled = count === 0;
}

$("categories").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});

$("search").addEventListener("input", renderMenu);

$("menu").addEventListener("click", event => {
  const button = event.target.closest("[data-item]");
  if (button) openDish(Number(button.dataset.item));
});

$("openCart").onclick = () => {
  renderCart();
  $("cart").showModal();
};

$("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  delete cart[button.dataset.remove];
  saveCart();
});

$("clearCart").onclick = () => {
  cart = {};
  saveCart();
};

document.querySelectorAll("[data-close]").forEach(button => {
  button.onclick = () => $(button.dataset.close).close();
});

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) {
        dialog.close();
      }
    }
  });
});

renderCategories();
renderMenu();
renderCart();











