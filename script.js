// ✅ Full product list with descriptions
const products = [
  {
    id: 1,
    name: "Classic Leather Tote",
    price: 120,
    category: "bags",
    image: "1.png",
    description: "Luxury leather tote for everyday elegance.",
  },
  {
    id: 2,
    name: "Minimalist Clutch",
    price: 85,
    category: "bags",
    image: "2.png",
    description: "Elegant and compact minimalist clutch.",
  },
  {
    id: 3,
    name: "Luxury Handbag",
    price: 160,
    category: "bags",
    image: "5.png",
    description: "High-end handbag with gold detailing.",
  },
  {
    id: 4,
    name: "Everyday Crossbody",
    price: 100,
    category: "bags",
    image: "4.png",
    description: "Casual crossbody for daily use.",
  },
  {
    id: 5,
    name: "Oxford Leather Shoes",
    price: 150,
    category: "shoes",
    image: "3.png",
    description: "Formal leather shoes for classic style.",
  },
  {
    id: 6,
    name: "Stylish Loafers",
    price: 110,
    category: "shoes",
    image: "6.png",
    description: "Modern loafers with soft leather finish.",
  },
  {
    id: 7,
    name: "Men’s Leather Belt",
    price: 60,
    category: "belts",
    image: "7.png",
    description: "Strong and stylish everyday belt.",
  },
  {
    id: 8,
    name: "Gold Buckle Belt",
    price: 70,
    category: "belts",
    image: "8.png",
    description: "Luxury belt with gold accent buckle.",
  },
  {
    id: 9,
    name: "Premium Sneakers",
    price: 140,
    category: "shoes",
    image: "9.png",
    description: "Premium comfort sneakers for all-day wear.",
  },
  {
    id: 10,
    name: "High-End Crossbody",
    price: 190,
    category: "bags",
    image: "10.png",
    description: "Premium crossbody with spacious interior.",
  },
];

// ✅ Cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ✅ Add to cart
function addToCart(productId) {
  cart.push(productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("🛒 Added to cart!");
  updateCartCount();
}

// ✅ Render products by category
function renderProducts(category = "") {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  // Highlight active filter button
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.category === category) {
      btn.classList.add("active");
    }
  });

  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  filtered.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    // Link to product detail page
    card.innerHTML = `
      <a href="product_details.html?id=${product.id}" class="product-link">
        <img src="images/${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>      
        <p><strong>$${product.price}</strong></p>
      </a>
      <button class="btn add-to-cart">Add to Cart</button>
    `;

    // Add to Cart still works separately
    card.querySelector(".add-to-cart").addEventListener("click", (e) => {
      e.preventDefault(); // Prevent <a> redirect
      e.stopPropagation();
      addToCart(product.id);
    });

    container.appendChild(card);
  });
}


// ✅ Render cart page
function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");
  cartItemsContainer.innerHTML = "";

  let total = 0;
  const itemMap = {};

  // Count quantities
  cart.forEach((id) => {
    itemMap[id] = itemMap[id] ? itemMap[id] + 1 : 1;
  });

  Object.keys(itemMap).forEach((id) => {
    const product = products.find((p) => p.id === parseInt(id));
    const quantity = itemMap[id];

    if (product) {
      const itemTotal = product.price * quantity;
      total += itemTotal;

      const itemDiv = document.createElement("div");
      itemDiv.className = "cart-item";
      itemDiv.innerHTML = `
        <img src="images/${product.image}" alt="${product.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <p>Price: $${product.price}</p>
          <div class="quantity-control">
            <button onclick="updateQuantity(${product.id}, -1)">−</button>
            <span>${quantity}</span>
            <button onclick="updateQuantity(${product.id}, 1)">+</button>
          </div>
          <p><strong>Subtotal:</strong> $${itemTotal}</p>
        </div>
      `;
      cartItemsContainer.appendChild(itemDiv);
    }
  });

  totalElement.textContent = `$${total}`;
}
function updateQuantity(productId, change) {
  const indexList = [];

  // Track indexes of all matching items in cart
  cart.forEach((id, i) => {
    if (id === productId) indexList.push(i);
  });

  if (change === 1) {
    cart.push(productId); // Add one
  } else if (change === -1 && indexList.length > 0) {
    cart.splice(indexList[0], 1); // Remove one occurrence
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// ✅ Cart icon count update
function updateCartCount() {
  const counter = document.getElementById("cart-count");
  if (counter) {
    counter.textContent = cart.length > 0 ? cart.length : "";
  }
}

// ✅ Checkout handler
function handleCheckout() {
  alert("✅ Order placed successfully!");
  localStorage.removeItem("cart");
  cart = [];
  updateCartCount();
  if (document.getElementById("cart-items")) {
    renderCart();
  }
}
window.addEventListener("scroll", () => {
  const stickyNavbar = document.getElementById("sticky-navbar");
  if (window.scrollY > 300) {
    stickyNavbar.classList.add("visible");
  } else {
    stickyNavbar.classList.remove("visible");
  }
});
function changeImage(imageSrc) {
  document.getElementById("mainImage").src = imageSrc;
}
