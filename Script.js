// ======================================================
// OLD SOUL ANTIQUES — GLOBAL JS (OPTIMIZED)
// ======================================================

// ======================================================
// TOAST MESSAGE
// ======================================================

function showToast(message, type = "success") {
  let toast = document.getElementById("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.className = "show";

  toast.style.background = type === "error" ? "#5c1010" : "#260000";

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// ======================================================
// WELCOME MESSAGE
// ======================================================

window.addEventListener("load", () => {
  setTimeout(() => {
    showToast(
      "Welcome to OldSoul Antiques by Natalia! We hope you like our products."
    );
  }, 700);

  renderFavorites();
  renderCart();
});

// ======================================================
// GLOBAL SEARCH
// ======================================================

const searchPages = [
  { keywords: ["home", "homepage", "main"], url: "HomePage.html" },
  { keywords: ["about", "our story", "natalia"], url: "AboutUs.html#our-story" },
  { keywords: ["partners", "parteneri"], url: "AboutUs.html#parteneri" },
  { keywords: ["products", "producte", "anubis", "mirror"], url: "Products.html" },
  { keywords: ["up coming", "hourglass"], url: "UpComing.html" },
  { keywords: ["top selling", "hourglass"], url: "TopSelling.html" },
  { keywords: ["best selling", "hourglass"], url: "BestSelling.html" },
  { keywords: ["contacts", "contact"], url: "Contacte.html" },
  { keywords: ["favorite", "wishlist"], url: "Favorite.html" },
  { keywords: ["bag", "cart", "checkout"], url: "Cos de cumparaturi.html" }
];

const globalSearch = document.getElementById("globalSearch");

if (globalSearch) {
  globalSearch.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const value = globalSearch.value.toLowerCase().trim();

      if (!value) return showToast("Enter something to search for.", "error");

      const result = searchPages.find((item) =>
        item.keywords.some((k) => value.includes(k))
      );

      if (result) window.location.href = result.url;
      else showToast("I didn't find the result.", "error");
    }
  });
}

// ======================================================
// NEWSLETTER
// ======================================================

document.querySelectorAll(".newsletter-form button").forEach((button) => {
  button.addEventListener("click", () => {
    const parent = button.closest(".newsletter-form");
    const input = parent?.querySelector("input");

    if (!input) return;

    const email = input.value.trim();

    if (!email) return showToast("Enter your email address.", "error");
    if (!validateEmail(email)) return showToast("The email address is not valid.", "error");

    showToast("You have successfully subscribed!");
    input.value = "";
  });
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ======================================================
// FAVORITES SYSTEM (FIXED)
// ======================================================

function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorites(favorites) {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function addToFavorites(product) {
  let favorites = getFavorites();

  if (favorites.some((p) => p.title === product.title)) {
    return showToast("The product is already in favorites.", "error");
  }

  favorites.push(product);
  saveFavorites(favorites);

  showToast("Produs adăugat la favorite!");
}

function removeFromFavorites(title) {
  let favorites = getFavorites();

  favorites = favorites.filter((p) => p.title !== title);
  saveFavorites(favorites);

  showToast("Produs eliminat din favorite.");
  renderFavorites();
}

// IMPORTANT: FIXED RENDER
function renderFavorites() {
  const container = document.getElementById("favoritesContainer");
  if (!container) return;

  const favorites = getFavorites();
  container.innerHTML = "";

  if (favorites.length === 0) {
    container.innerHTML = `<p class="empty-message">Your Favorite is empty</p>`;
    return;
  }

  favorites.forEach((product) => {
    container.innerHTML += `
      <div class="favorite-item">
        <img src="${product.image}" alt="${product.title}">
        <div class="favorite-info">
          <h2>${product.title}</h2>
          <p>${product.price}</p>
          <button onclick="removeFromFavorites('${product.title}')">
            Remove
          </button>
        </div>
      </div>
    `;
  });
}

// ======================================================
// CART SYSTEM
// ======================================================

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  let cart = getCart();

  const existing = cart.find((p) => p.title === product.title);
  

  if (existing) existing.quantity += 1;
  else {
    product.quantity = 1;
    cart.push(product);
  }

  saveCart(cart);
  showToast("Product added to bag!");
}

function removeFromCart(title) {
  let cart = getCart().filter((p) => p.title !== title);
  saveCart(cart);
  showToast("Product removed from bag.");
  renderCart();
}

function increaseQuantity(title) {
  let cart = getCart();

  cart.forEach((p) => {
    if (p.title === title) p.quantity++;
  });

  saveCart(cart);
  renderCart();
}

function decreaseQuantity(title) {
  let cart = getCart();

  cart.forEach((p) => {
    if (p.title === title && p.quantity > 1) p.quantity--;
  });

  saveCart(cart);
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartContainer");
  if (!container) return;

  const cart = getCart();
  container.innerHTML = "";

  let total = 0;

  cart.forEach((product) => {
    const price = parseInt(product.price.replace(/[^\d]/g, ""));
    total += price * product.quantity;

   container.innerHTML += `
<div class="cart-product">

    <div class="cart-product-image">
        <img src="${product.image}" alt="${product.title}">
    </div>

    <div class="cart-product-info">

        <h2>${product.title}</h2>

        <div class="cart-price">
            ${product.price}
        </div>

        <div class="cart-actions">

            <div class="quantity-box">

                <button onclick="decreaseQuantity('${product.title}')">
                    −
                </button>

                <span>
                    ${product.quantity}
                </span>

                <button onclick="increaseQuantity('${product.title}')">
                    +
                </button>

            </div>

            <button
              class="favorite-btn"
              onclick="removeFromCart('${product.title}')">
              <i class="fa-solid fa-trash"></i>
            </button>

        </div>

    </div>

</div>

`;});


  const totalEl = document.getElementById("cartTotal");
  if (totalEl) totalEl.innerText = total + " MDL";
}

// ======================================================
// ADD BUTTONS
// ======================================================
document.querySelectorAll(".add-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-details") || btn.closest(".product-card");

    const product = {
      title: card.querySelector("h2")?.innerText,
      price: card.querySelector(".price")?.innerText || "0 MDL",
      image:
        document.querySelector(".main-image-inner")?.src ||
        card.querySelector("img")?.src
    };

    addToCart(product);
  });
});

// ======================================================
// FAVORITE BUTTONS
// ======================================================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-details, .product-card");
      if (!card) return;

      const product = {
        title: card.querySelector("h2")?.innerText,
        price: card.querySelector(".price")?.innerText || "0 MDL",
        image: card.querySelector("img")?.src
      };

      addToFavorites(product);
    });
  });
});
// ======================================================
// PRODUCT GALLERY
// ======================================================

const thumbnails = document.querySelectorAll(".thumbnail");
const mainImage = document.getElementById("mainProductImage");

if (thumbnails && mainImage) {
  thumbnails.forEach((t) => {
    t.addEventListener("click", () => {
      mainImage.src = t.src;
      thumbnails.forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
    });
  });
}


// ======================================================
// CONTACT FORM VALIDATION
// ======================================================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

  contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const subject = contactForm.querySelector("select");
    const name = contactForm.querySelector('input[type="text"]');
    const email = contactForm.querySelector('input[type="email"]');
    const message = contactForm.querySelector("textarea");

    // VALIDATION

    if (
      subject.value === "Choose the subject" ||
      name.value.trim() === "" ||
      email.value.trim() === "" ||
      message.value.trim() === ""
    ) {

      showToast("Please complete all fields.", "error");
      return;
    }

    // EMAIL VALIDATION

    if (!validateEmail(email.value)) {
      showToast("Enter a valid email address.", "error");
      return;
    }

    // SUCCESS

    showToast("Message sent successfully!");

    contactForm.reset();

  });

}
// ======================================================
// ADVANCED CHECKOUT
// ======================================================

const checkoutButton = document.getElementById("checkoutBtn");

if (checkoutButton) {

  checkoutButton.addEventListener("click", () => {

    const cart = getCart();
    

    // BAG EMPTY
    const emptyText = document.getElementById("emptyCartText");

if (emptyText) {
  emptyText.style.display =
    cart.length === 0 ? "block" : "none";
}
const subtotal = document.getElementById("summarySubtotal");

if (subtotal) {
  subtotal.innerText = total + " MDL";
}

if (totalEl) {
  totalEl.innerText = total + " MDL";
}
    if (cart.length === 0) {
      showToast("Your bag is empty.", "error");
      return;
    }

    // STEP 1
    const existingModal = document.querySelector(".checkout-modal");
    if (existingModal) existingModal.remove();

    const modal = document.createElement("div");

    modal.className = "checkout-modal";

    modal.innerHTML = `

      <div class="checkout-content">

        <h2>Personal Information</h2>

        <input type="text" id="clientName" placeholder="Full Name">

        <input type="tel" id="clientPhone" placeholder="Phone Number">

        <input type="email" id="clientEmail" placeholder="Email Address">

        <input type="text" id="clientCountry" placeholder="Country">

        <input type="text" id="clientCity" placeholder="City">

        <input type="text" id="clientAddress" placeholder="Address">

        <button id="continueToPayment">
          Continue
        </button>

      </div>

    `;

    document.body.appendChild(modal);

    // STEP 2
    document
      .getElementById("continueToPayment")
      .addEventListener("click", () => {

        const name = document.getElementById("clientName").value.trim();
        const phone = document.getElementById("clientPhone").value.trim();
        const email = document.getElementById("clientEmail").value.trim();
        const country = document.getElementById("clientCountry").value.trim();
        const city = document.getElementById("clientCity").value.trim();
        const address = document.getElementById("clientAddress").value.trim();

        if (
          !name ||
          !phone ||
          !email ||
          !country ||
          !city ||
          !address
        ) {
          showToast("Please complete all fields.", "error");
          return;
        }

        modal.innerHTML = `

          <div class="checkout-content">

            <h2>Payment Method</h2>

            <button class="payment-option" id="cardPayment">
              Pay with Card
            </button>

            <button class="payment-option" id="cashPayment">
              Cash on Delivery
            </button>

          </div>

        `;

        // CARD FORM
        document
          .getElementById("cardPayment")
          .addEventListener("click", () => {

            modal.innerHTML = `

              <div class="checkout-content">

                <h2>Card Details</h2>

                <input type="text" id="cardName" placeholder="Name on Card">

                <input type="text" id="cardNumber" placeholder="Card Number">

                <input type="text" id="cardExpire" placeholder="MM/YY">

                <input type="text" id="cardCVV" placeholder="CVV">

                <button id="finishOrder">
                  Finish Order
                </button>

              </div>

            `;

            document
              .getElementById("finishOrder")
              .addEventListener("click", () => {

                const cardName =
                  document.getElementById("cardName").value.trim();

                const cardNumber =
                  document.getElementById("cardNumber").value.trim();

                const cardExpire =
                  document.getElementById("cardExpire").value.trim();

                const cardCVV =
                  document.getElementById("cardCVV").value.trim();

                if (
                  !cardName ||
                  !cardNumber ||
                  !cardExpire ||
                  !cardCVV
                ) {
                  showToast("Please complete card details.", "error");
                  return;
                }

                showToast("Order placed successfully!");

                localStorage.removeItem("cart");

                setTimeout(() => {
                  location.reload();
                }, 2000);

              });

          });

        // CASH DELIVERY
        document
          .getElementById("cashPayment")
          .addEventListener("click", () => {

            showToast("Order placed successfully!");

            localStorage.removeItem("cart");

            setTimeout(() => {
              location.reload();
            }, 2000);

          });

      });

  });

}
let currentSlide = 0;

const slides = document.querySelectorAll(".hero-slide");

function showSlide(index) {
  slides.forEach((s, i) => {
    s.classList.toggle("active", i === index);
  });
}

function heroSlide(direction) {
  currentSlide += direction;

  if (currentSlide >= slides.length) currentSlide = 0;
  if (currentSlide < 0) currentSlide = slides.length - 1;

  showSlide(currentSlide);
}

// auto slider
setInterval(() => {
  heroSlide(1);
}, 5000);