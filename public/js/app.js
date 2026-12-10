// =================================
// KAEDI'S LUSH PATISSERIE
// Shopping Cart and Product Display
// =================================

// PRODUCT INVENTORY

const products = [

    {
        id: 1,
        name: "Artisan Wheat Bread",
        category: "Fresh Loaves & Pastries",
        description: "Freshly crafted from 3 sheaves of golden wheat.",
        hunger: "5 hunger points",
        price: 4,
        stock: 25,
        image: "bread.png"
    },
    {
        id: 2,
        name: "Spiced Pumpkin Pie",
        category: "Fresh Loaves & Pastries",
        description: "Farm-fresh pumpkin, sugar cane, and free-range chicken eggs.",
        hunger: "8 hunger points",
        price: 7,
        stock: 15,
        image: "pumpkinpie.png"
    },
    {
        id: 3,
        name: "Classic Vanilla Cake",
        category: "Sweet Treats",
        description: "Square vanilla sponge topped with white frosting and red berry glaze.",
        hunger: "7 slices, 14 hunger points",
        price: 12,
        stock: 10,
        image: "cake.png"
    },
    {
        id: 4,
        name: "Cocoa Chip Cookies",
        category: "Sweet Treats",
        description: "Crispy bite-sized treats made with jungle cocoa beans and wheat.",
        hunger: "Block of 8 pieces",
        price: 5,
        stock: 30,
        image: "cookie.png"
    },
    {
        id: 5,
        name: "24-Karat Golden Apple",
        category: "Luxury Gaps",
        description: "Crisp orchard apple dipped in pure gold ingots. Good for curing zombified villagers.",
        hunger: "2 hunger points, Absorption I + Regeneration II.",
        price: 15,
        stock: 8,
        image: "gapple.png"
    },
    {
        id: 6,
        name: "Enchanted Notch Apple",
        category: "Luxury Gaps",
        description: "Our rarest delicacy found in Ominous Vaults from Trial Chambers. Need immortality? Take a bite!",
        hunger: "4 hunger points, maximum health effects.",
        price: 32,
        stock: 3,
        image: "egapple.png"
    },
    {
        id: 7,
        name: "Wildflower Honey Bottle",
        category: "Fluids ;)",
        description: "Harvested straight from lush tree beehives.",
        hunger: "Cures poison effects",
        price: 6,
        stock: 20,
        image: "honey.png"
    },
    {
        id: 8,
        name: "Fresh Milk Bucket",
        category: "Fluids ;)",
        description: "Pure, farm-fresh cow milk served to the brim in a newly crafted iron bucket. ",
        hunger: "Instant status effect cleanse",
        price: 8,
        stock: 12,
        image: "milk.png"
    }
];

// DELIVERY OPTIONS

const deliveryOptions = {
    pickup: 0,
    minecart: 2,
    elytra: 5,
    ender: 10
};

const deliveryNames = {
    pickup: "Bakery Pickup",
    minecart: "Minecart Express",
    elytra: "Elytra Air-Drop",
    ender: "Ender Pearl"
};

// SHOPPING CART

let cart = [];
let isCheckingOut = false;

// EMERALD ICON HELPER
// Returns an amount followed by the emerald icon (HTML).
// Alerts can't render images, so the receipt uses 🟩 instead.

const EMERALD_IMG =
    `<img class="emerald-icon" src="images/icons/emeraldicon.png" alt="emeralds">`;

function emeralds(amount) {
    return `${amount}${EMERALD_IMG}`;
}

// DISPLAY PRODUCTS

function displayProducts() {
    const container = document.getElementById("product-container");

    const categories = [...new Set(products.map(product => product.category))];

    container.innerHTML = categories.map(category => {
        const categoryProducts = products.filter(
            product => product.category === category
        );

        return `
            <div class="category-section">
                <h3 class="category-title">${category}</h3>

                <div class="product-grid">
                    ${categoryProducts.map(product => `
                        <article class="product-card">
                            <div class="product-image">
                                ${itemModel(product)}
                            </div>

                            <h3>${product.name}</h3>

                            <p class="product-description">
                                ${product.description}
                            </p>

                            <p class="hunger">
                                ✦ ${product.hunger}
                            </p>

                            <p class="product-stock">
                                Available: ${product.stock} pcs.
                            </p>

                            <div class="product-bottom">
                                <span class="product-price">
                                    ${emeralds(product.price)}
                                </span>

                                <button
                                    class="add-button"
                                    onclick="addToCart(${product.id}, this)"
                                    ${product.stock === 0 ? "disabled" : ""}
                                >
                                    + ADD
                                </button>
                            </div>
                        </article>
                    `).join("")}
                </div>
            </div>
        `;
    }).join("");
}

// ADD PRODUCT TO CART

function addToCart(productId, sourceButton) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const cartItem = cart.find(item => item.id === productId);
    const currentQuantity = cartItem ? cartItem.quantity : 0;

    if (currentQuantity >= product.stock) {
        alert("Not enough stock available!");
        return;
    }

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            stock: product.stock,
            image: product.image
        });
    }

    updateCart();

    // Animation only plays after the stock check passes
    const card = sourceButton ? sourceButton.closest(".product-card") : null;
    flyToCart(card ? card.querySelector(".product-image") : null, product.image);
}

// CHANGE PRODUCT QUANTITY

function changeQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);

    if (!item) return;

    const quantity = Number(newQuantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        updateCart();
        return;
    }

    if (quantity > item.stock) {
        alert("Sorry! Only " + item.stock + " units are available.");
        updateCart();
        return;
    }

    item.quantity = quantity;
    updateCart();
}

// REMOVE PRODUCT

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// =================================
// ADD-TO-CART ANIMATION
// =================================

const FLY_SIZE = 48;
let cartPopAnimation = null;

// Each click creates its own independent flyer, so rapid clicks
// never conflict. The cart "pop" restarts cleanly each time.

function flyToCart(sourceEl, imageName) {
    const cartButton = document.getElementById("cart-toggle");
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!sourceEl || !cartButton || reduceMotion) {
        popCartButton();
        return;
    }

    const from = sourceEl.getBoundingClientRect();
    const to = cartButton.getBoundingClientRect();

    const startX = from.left + from.width / 2 - FLY_SIZE / 2;
    const startY = from.top + from.height / 2 - FLY_SIZE / 2;
    const endX = to.left + to.width / 2 - FLY_SIZE / 2;
    const endY = to.top + to.height / 2 - FLY_SIZE / 2;

    // Control point: the item rises first, then curves into the cart
    const ctrlX = startX;
    const ctrlY = endY;

    const flyer = document.createElement("img");
    flyer.className = "fly-item";
    flyer.src = `images/icons/${imageName}`;
    flyer.alt = "";
    flyer.draggable = false;
    document.body.appendChild(flyer);

    // Sample a quadratic curve; eased progress (p²) starts slow
    // and accelerates, like being pulled in by a magnet.
    const steps = 24;
    const frames = [];

    for (let i = 0; i <= steps; i++) {
        const p = i / steps;
        const e = p * p;
        const inv = 1 - e;

        const x = inv * inv * startX + 2 * inv * e * ctrlX + e * e * endX;
        const y = inv * inv * startY + 2 * inv * e * ctrlY + e * e * endY;
        const scale = 1 - 0.65 * e;
        const rotate = 25 * e;

        frames.push({
            transform:
                `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ` +
                `scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(1)}deg)`,
            opacity: p > 0.9 ? 0.7 : 1
        });
    }

    const animation = flyer.animate(frames, {
        duration: 650,
        easing: "linear",
        fill: "forwards"
    });

    animation.onfinish = () => {
        flyer.remove();
        popCartButton();
    };

    animation.oncancel = () => flyer.remove();
}

function popCartButton() {
    const cartButton = document.getElementById("cart-toggle");
    if (!cartButton) return;

    if (cartPopAnimation) cartPopAnimation.cancel();

    cartPopAnimation = cartButton.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.22)", offset: 0.35 },
            { transform: "scale(0.96)", offset: 0.65 },
            { transform: "scale(1)" }
        ],
        { duration: 380, easing: "ease-out" }
    );
}

// UPDATE SHOPPING CART

function updateCart() {
    const cartContainer = document.getElementById("cart-items");

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <p class="empty-cart">
                <img src="images/icons/cake.gif" alt="Flippin' cake">
                Your minecart is empty.
            </p>
        `;
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="cart-item">

                <span class="cart-item-icon">
                    <img
                        src="images/icons/${item.image}"
                        alt="${item.name}"
                    >
                </span>

                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${emeralds(item.price)} each</p>
                </div>

                <input
                    class="cart-quantity"
                    type="number"
                    min="1"
                    max="${item.stock}"
                    value="${item.quantity}"
                    aria-label="Quantity of ${item.name}"
                    onchange="changeQuantity(${item.id}, this.value)"
                >

                <strong class="cart-line-total">
                    ${emeralds(item.price * item.quantity)}
                </strong>

                <button
                    class="remove-button"
                    onclick="removeFromCart(${item.id})"
                    aria-label="Remove ${item.name}"
                >
                    ✕
                </button>

            </div>
        `).join("");
    }

    calculateTotal();

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cart-count").textContent = totalItems;
}

// PRELIMINARY CART TOTAL
// This is only a live estimate for the shopping cart.
// The actual checkout calculation comes from GNU COBOL.

function calculateTotal() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const delivery = document.getElementById("delivery").value;
    const deliveryFee = deliveryOptions[delivery] ?? 0;

    const total = subtotal + deliveryFee;

    document.getElementById("subtotal").innerHTML = emeralds(subtotal);
    document.getElementById("delivery-fee").innerHTML = emeralds(deliveryFee);
    document.getElementById("total").innerHTML = emeralds(total);
}

// DELIVERY SELECTION

document.getElementById("delivery").addEventListener(
    "change",
    calculateTotal
);

// =================================
// CHECKOUT - NODE.JS + COBOL API
// =================================

async function checkout() {
    if (isCheckingOut) return;

    if (cart.length === 0) {
        alert("Your basket is empty! Add some treats first. 🍪");
        return;
    }

    const checkoutButton = document.getElementById("checkout-btn");
    const delivery = document.getElementById("delivery").value;

    if (!Object.hasOwn(deliveryOptions, delivery)) {
        alert("Please select a valid delivery method.");
        return;
    }

    // Prepare order data for the API.
    // Only send product IDs and quantities.
    // Prices are verified by the backend and COBOL.

    const orderData = {
        items: cart.map(item => ({
            id: item.id,
            quantity: item.quantity
        })),
        delivery: delivery
    };

    try {
        isCheckingOut = true;

        checkoutButton.disabled = true;
        checkoutButton.textContent = "CALCULATING ORDER...";

        const response = await fetch("/api/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Unable to calculate your order."
            );
        }

        // Display the values returned by GNU COBOL.

        document.getElementById("subtotal").innerHTML =
            emeralds(result.subtotal);

        document.getElementById("delivery-fee").innerHTML =
            emeralds(result.deliveryFee);

        document.getElementById("total").innerHTML =
            emeralds(result.total);

        const receiptItems = result.items.map(item => {
            return `${item.name} x${item.quantity} — ${item.unitPrice * item.quantity} 🟩`;
        }).join("\n");

        const receipt = `
+-+- KAEDI'S LUSH PATISSERIE -+-+
       ORDER SUMMARY
----------------------------

${receiptItems}

----------------------------
Subtotal: ${result.subtotal} 🟩
Delivery: ${deliveryNames[result.delivery] || result.delivery}
Delivery Fee: ${result.deliveryFee} 🟩

TOTAL: ${result.total} 🟩

Calculated by: ${result.calculatedBy}

Your order total has been verified!
        `;

        alert(receipt);

        // Keep the cart intact for now.
        // Orders are calculated but not yet saved
        // to a permanent order database.

    } catch (error) {
        console.error("Checkout error:", error);

        alert(
            "Oops! Something went wrong during checkout.\n\n" +
            error.message +
            "\n\nPlease try again."
        );

    } finally {
        isCheckingOut = false;

        checkoutButton.disabled = false;
        checkoutButton.textContent = "PROCEED TO CHECKOUT";
    }
}

// CONNECT CHECKOUT BUTTON

document.getElementById("checkout-btn").addEventListener(
    "click",
    checkout
);

// =================================
// SHOPPING CART DRAWER CONTROLS
// =================================

const cartToggle = document.getElementById("cart-toggle");
const cartOverlay = document.getElementById("cart-overlay");
const closeCart = document.getElementById("close-cart");

function openCart() {
    cartOverlay.classList.add("open");
    cartToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeCart.focus();
}

function closeCartDrawer() {
    cartOverlay.classList.remove("open");
    cartToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    cartToggle.focus();
}

// Open basket

cartToggle.addEventListener("click", openCart);

// Close basket using X

closeCart.addEventListener("click", closeCartDrawer);

// Close when clicking outside the drawer

cartOverlay.addEventListener("click", (event) => {
    if (event.target === cartOverlay) {
        closeCartDrawer();
    }
});

// Close using ESC key

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        cartOverlay.classList.contains("open")
    ) {
        closeCartDrawer();
    }
});

// =================================
// 3D ITEM EFFECT (BOB + SPIN + DRAG)
// =================================

// Each menu icon is built from stacked copies of the same PNG.
// Stacking gives the flat sprite a little thickness, like a
// dropped item in Minecraft, so it still looks solid when turned.

const ITEM_LAYERS = 8;
const ITEM_GAP = 1; // px between layers

function itemModel(product) {
    let layers = "";

    for (let i = 0; i < ITEM_LAYERS; i++) {
        const z = (i - (ITEM_LAYERS - 1) / 2) * ITEM_GAP;
        const isFace = i === 0 || i === ITEM_LAYERS - 1;

        layers += `<img
            class="item-layer${isFace ? "" : " item-edge"}"
            src="images/icons/${product.image}"
            alt=""
            draggable="false"
            style="transform: translateZ(${z}px)"
        >`;
    }

    return `
        <div class="item-stage" role="img" aria-label="${product.name}">
            <div class="item-model">${layers}</div>
        </div>
    `;
}

function initItems() {
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const items = [];

    document.querySelectorAll(".item-stage").forEach((stage, index) => {
        const item = {
            model: stage.querySelector(".item-model"),
            yaw: 0,
            pitch: 0,
            velocity: 0,
            dragging: false,
            lastX: 0,
            lastY: 0,
            phase: index * 0.9 // so the items don't all bob in sync
        };

        stage.addEventListener("pointerdown", (event) => {
            item.dragging = true;
            item.lastX = event.clientX;
            item.lastY = event.clientY;
            stage.classList.add("dragging");
            stage.setPointerCapture(event.pointerId);
        });

        stage.addEventListener("pointermove", (event) => {
            if (!item.dragging) return;

            const dx = event.clientX - item.lastX;
            const dy = event.clientY - item.lastY;

            item.lastX = event.clientX;
            item.lastY = event.clientY;

            item.yaw += dx * 0.7;
            item.velocity = dx * 0.7;
            item.pitch = Math.max(-60, Math.min(60, item.pitch - dy * 0.5));
        });

        const stopDrag = () => {
            item.dragging = false;
            stage.classList.remove("dragging");
        };

        stage.addEventListener("pointerup", stopDrag);
        stage.addEventListener("pointercancel", stopDrag);

        items.push(item);
    });

    let time = 0;
    let lastFrame = performance.now();

    function animate(now) {
        const dt = Math.min(0.05, (now - lastFrame) / 1000);
        lastFrame = now;
        time += dt;

        items.forEach(item => {
            if (!item.dragging) {
                item.yaw += item.velocity;     // keep drifting after a flick
                item.velocity *= 0.94;
                item.pitch *= 0.93;            // ease back upright

                if (!reduceMotion) {
                    item.yaw += dt * 45;       // slow auto-spin
                }
            }

            const bob = reduceMotion
                ? 0
                : Math.sin(time * 2.4 + item.phase) * 5;

            item.model.style.transform =
                `translateY(${bob.toFixed(2)}px) ` +
                `rotateX(${item.pitch.toFixed(2)}deg) ` +
                `rotateY(${item.yaw.toFixed(2)}deg)`;
        });

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

// =================================
// INITIALIZE WEBSITE
// =================================

displayProducts();
initItems();
updateCart();